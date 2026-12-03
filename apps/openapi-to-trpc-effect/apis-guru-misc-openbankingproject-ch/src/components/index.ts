import { Schema } from 'effect'

export const CashAccountTypeSchema = Schema.String.annotate({
  description: 'ExternalCashAccountType1Code from ISO 20022.\n',
})

export type CashAccountTypeSchema = Schema.Schema.Type<typeof CashAccountTypeSchema>

export const CurrencyCodeSchema = Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
  description: 'ISO 4217 Alpha 3 currency code.\n',
  jsonSchemaExamples: ['EUR'],
})

export type CurrencyCodeSchema = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const IbanSchema = Schema.String.check(
  Schema.isPattern(/[A-Z]{2,2}[0-9]{2,2}[a-zA-Z0-9]{1,30}/),
).annotate({
  description: 'IBAN of an account.',
  jsonSchemaExamples: ['FR7612345987650123456789014'],
})

export type IbanSchema = Schema.Schema.Type<typeof IbanSchema>

export const OtherAccountIdentification1CHSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 34, {
    expected: 'a string of at most 34 characters',
  }),
).annotate({
  description:
    'Other payment account Identifier.\nadapted from ISO pain.001.001.03.ch.02 GenericAccountIdentification1-CH\n',
  jsonSchemaExamples: ['90-100100-0'],
})

export type OtherAccountIdentification1CHSchema = Schema.Schema.Type<
  typeof OtherAccountIdentification1CHSchema
>

export const AccountReference16CHSchema = Schema.Struct({
  cashAccountType: Schema.optionalKey(CashAccountTypeSchema),
  currency: Schema.optionalKey(CurrencyCodeSchema),
  iban: Schema.optionalKey(IbanSchema),
  otherAccountIdentification: Schema.optionalKey(OtherAccountIdentification1CHSchema),
}).annotate({
  description:
    'Reference to an account by either\n  * IBAN, of a payment accounts, or\n  * otherAccountIdentification, for payment accounts if there is no IBAN\nadapted from ISO pain.001.001.03.ch.02 CashAccount16-CH_IdTpCcy\n',
})

export type AccountReference16CHSchema = Schema.Schema.Type<typeof AccountReference16CHSchema>

export const BicfiSchema = Schema.String.check(
  Schema.isPattern(/[A-Z]{6,6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3,3}){0,1}/),
).annotate({ description: 'BICFI\n', jsonSchemaExamples: ['AAAADEBBXXX'] })

export type BicfiSchema = Schema.Schema.Type<typeof BicfiSchema>

export const CreditorIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description: 'Identification of Creditors, e.g. a SEPA Creditor ID.',
  jsonSchemaExamples: ['Creditor Id 5678'],
})

export type CreditorIdSchema = Schema.Schema.Type<typeof CreditorIdSchema>

export const CreditorNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Creditor name.', jsonSchemaExamples: ['Creditor Name'] })

export type CreditorNameSchema = Schema.Schema.Type<typeof CreditorNameSchema>

export const ReportExchangeRateSchema = Schema.Struct({
  contractIdentification: Schema.optionalKey(Schema.String),
  exchangeRate: Schema.String,
  quotationDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  sourceCurrency: CurrencyCodeSchema,
  targetCurrency: CurrencyCodeSchema,
  unitCurrency: Schema.String,
}).annotate({ description: 'Exchange Rate.' })

export type ReportExchangeRateSchema = Schema.Schema.Type<typeof ReportExchangeRateSchema>

export const ReportExchangeRateListSchema = Schema.Array(ReportExchangeRateSchema).annotate({
  description: 'Array of exchange rates.',
})

export type ReportExchangeRateListSchema = Schema.Schema.Type<typeof ReportExchangeRateListSchema>

export const DebtorNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Debtor name.', jsonSchemaExamples: ['Debtor Name'] })

export type DebtorNameSchema = Schema.Schema.Type<typeof DebtorNameSchema>

export const PurposeCodeSchema = Schema.Literals(['SALA', 'PENS']).annotate({
  description:
    'ExternalPurpose1Code from ISO 20022.\n\nValues from ISO 20022 External Code List ExternalCodeSets_1Q2018 June 2018.\n',
})

export type PurposeCodeSchema = Schema.Schema.Type<typeof PurposeCodeSchema>

export const RemittanceInformationStructuredSchema = Schema.Struct({
  SCORorQRRorIPI: Schema.optionalKey(
    Schema.Literals(['SCOR', 'QRR', 'IPI']).annotate({ jsonSchemaExamples: ['SCOR'] }),
  ),
  additionalRemittanceInformation: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ),
  ),
  reference: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['15 00011 23456 78901 23456 78901'] }),
  referenceIssuer: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  referenceType: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
}).annotate({ description: 'Structured remittance information.\n' })

export type RemittanceInformationStructuredSchema = Schema.Schema.Type<
  typeof RemittanceInformationStructuredSchema
>

export const RemittanceInformationStructuredArraySchema = Schema.Array(
  RemittanceInformationStructuredSchema,
).annotate({ description: 'Array of structured remittance information.\n' })

export type RemittanceInformationStructuredArraySchema = Schema.Schema.Type<
  typeof RemittanceInformationStructuredArraySchema
>

export const RemittanceInformationUnstructuredSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description: 'Unstructured remittance information.\n',
  jsonSchemaExamples: ['Ref Number Merchant'],
})

export type RemittanceInformationUnstructuredSchema = Schema.Schema.Type<
  typeof RemittanceInformationUnstructuredSchema
>

export const RemittanceInformationUnstructuredArraySchema = Schema.Array(
  RemittanceInformationUnstructuredSchema,
).annotate({
  description: 'Array of unstructured remittance information.\n',
  jsonSchemaExamples: [['Ref Number Merchant', 'Some Other Text']],
})

export type RemittanceInformationUnstructuredArraySchema = Schema.Schema.Type<
  typeof RemittanceInformationUnstructuredArraySchema
>

export const AmountValueSchema = Schema.String.check(
  Schema.isPattern(/-?[0-9]{1,14}(\.[0-9]{1,3})?/),
).annotate({
  description:
    'The amount given with fractional digits, where fractions must be compliant to the currency definition.\nUp to 14 significant figures. Negative amounts are signed by minus.\nThe decimal separator is a dot.\n\n**Example:**\nValid representations for EUR with up to two decimals are:\n\n  * 1056\n  * 5768.2\n  * -1.50\n  * 5877.78\n',
  jsonSchemaExamples: ['5877.78'],
})

export type AmountValueSchema = Schema.Schema.Type<typeof AmountValueSchema>

export const AmountSchema = Schema.Struct({
  amount: AmountValueSchema,
  currency: CurrencyCodeSchema,
}).annotate({ jsonSchemaExamples: [{ amount: '123', currency: 'EUR' }] })

export type AmountSchema = Schema.Schema.Type<typeof AmountSchema>

export const UltimateCreditorSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Ultimate creditor.', jsonSchemaExamples: ['Ultimate Creditor'] })

export type UltimateCreditorSchema = Schema.Schema.Type<typeof UltimateCreditorSchema>

export const UltimateDebtorSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Ultimate debtor.', jsonSchemaExamples: ['Ultimate Debtor'] })

export type UltimateDebtorSchema = Schema.Schema.Type<typeof UltimateDebtorSchema>

export const EntryDetailsElementSchema = Schema.Struct({
  checkId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Identification of a Cheque.' }),
  ),
  creditorAccount: Schema.optionalKey(AccountReference16CHSchema),
  creditorAgent: Schema.optionalKey(BicfiSchema),
  creditorId: Schema.optionalKey(CreditorIdSchema),
  creditorName: Schema.optionalKey(CreditorNameSchema),
  currencyExchange: Schema.optionalKey(ReportExchangeRateListSchema),
  debtorAccount: Schema.optionalKey(AccountReference16CHSchema),
  debtorAgent: Schema.optionalKey(BicfiSchema),
  debtorName: Schema.optionalKey(DebtorNameSchema),
  endToEndId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Unique end to end identity.' }),
  ),
  mandateId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Identification of Mandates, e.g. a SEPA Mandate ID.' }),
  ),
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationStructuredArray: Schema.optionalKey(
    RemittanceInformationStructuredArraySchema,
  ),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  remittanceInformationUnstructuredArray: Schema.optionalKey(
    RemittanceInformationUnstructuredArraySchema,
  ),
  transactionAmount: AmountSchema,
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
})

export type EntryDetailsElementSchema = Schema.Schema.Type<typeof EntryDetailsElementSchema>

export const HrefEntrySchema = Schema.String.annotate({
  description: 'Link to a resource.',
  jsonSchemaExamples: ['/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983'],
})

export type HrefEntrySchema = Schema.Schema.Type<typeof HrefEntrySchema>

export const HrefTypeSchema = Schema.Struct({ href: Schema.optionalKey(HrefEntrySchema) }).annotate(
  { description: 'Link to a resource.' },
)

export type HrefTypeSchema = Schema.Schema.Type<typeof HrefTypeSchema>

export const LinksAllSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(HrefTypeSchema),
    authoriseTransaction: Schema.optionalKey(HrefTypeSchema),
    balances: Schema.optionalKey(HrefTypeSchema),
    cardAccount: Schema.optionalKey(HrefTypeSchema),
    cardTransactions: Schema.optionalKey(HrefTypeSchema),
    confirmation: Schema.optionalKey(HrefTypeSchema),
    download: Schema.optionalKey(HrefTypeSchema),
    first: Schema.optionalKey(HrefTypeSchema),
    last: Schema.optionalKey(HrefTypeSchema),
    next: Schema.optionalKey(HrefTypeSchema),
    previous: Schema.optionalKey(HrefTypeSchema),
    scaOAuth: Schema.optionalKey(HrefTypeSchema),
    scaRedirect: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    selectAuthenticationMethod: Schema.optionalKey(HrefTypeSchema),
    self: Schema.optionalKey(HrefTypeSchema),
    startAuthorisation: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithProprietaryData: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithTransactionAuthorisation: Schema.optionalKey(HrefTypeSchema),
    status: Schema.optionalKey(HrefTypeSchema),
    transactionDetails: Schema.optionalKey(HrefTypeSchema),
    transactions: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updateEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updateProprietaryData: Schema.optionalKey(HrefTypeSchema),
    updatePsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updatePsuIdentification: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({ description: 'A _link object with all availabel link types.\n' })

export type LinksAllSchema = Schema.Schema.Type<typeof LinksAllSchema>

export const MessageCode400AISSchema = Schema.Literals([
  'FORMAT_ERROR',
  'PARAMETER_NOT_CONSISTENT',
  'PARAMETER_NOT_SUPPORTED',
  'SERVICE_INVALID',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
  'RESOURCE_BLOCKED',
  'TIMESTAMP_INVALID',
  'PERIOD_INVALID',
  'SCA_METHOD_UNKNOWN',
  'SCA_INVALID',
  'CONSENT_UNKNOWN',
  'SESSIONS_NOT_SUPPORTED',
]).annotate({ description: 'Message codes defined for AIS for HTTP Error code 400 (BAD_REQUEST).' })

export type MessageCode400AISSchema = Schema.Schema.Type<typeof MessageCode400AISSchema>

export const TppErrorDetailSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 500, {
    expected: 'a string of at most 500 characters',
  }),
).annotate({
  description:
    'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
})

export type TppErrorDetailSchema = Schema.Schema.Type<typeof TppErrorDetailSchema>

export const TppErrorTitleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({
  description:
    'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
})

export type TppErrorTitleSchema = Schema.Schema.Type<typeof TppErrorTitleSchema>

export const Error400AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode400AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode400AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for AIS.\n',
})

export type Error400AISSchema = Schema.Schema.Type<typeof Error400AISSchema>

export const TppMessageCategorySchema = Schema.Literals(['ERROR', 'WARNING']).annotate({
  description: 'Category of the TPP message category.',
})

export type TppMessageCategorySchema = Schema.Schema.Type<typeof TppMessageCategorySchema>

export const TppMessageTextSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 500, {
    expected: 'a string of at most 500 characters',
  }),
).annotate({ description: 'Additional explaining text to the TPP.' })

export type TppMessageTextSchema = Schema.Schema.Type<typeof TppMessageTextSchema>

export const TppMessage400AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode400AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage400AISSchema = Schema.Schema.Type<typeof TppMessage400AISSchema>

export const Error400NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage400AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
})

export type Error400NGAISSchema = Schema.Schema.Type<typeof Error400NGAISSchema>

export const MessageCode400PIISSchema = Schema.Literals([
  'FORMAT_ERROR',
  'PARAMETER_NOT_CONSISTENT',
  'PARAMETER_NOT_SUPPORTED',
  'SERVICE_INVALID',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
  'RESOURCE_BLOCKED',
  'TIMESTAMP_INVALID',
  'PERIOD_INVALID',
  'SCA_METHOD_UNKNOWN',
  'SCA_INVALID',
  'CONSENT_UNKNOWN',
  'CARD_INVALID',
  'NO_PIIS_ACTIVATION',
]).annotate({
  description: 'Message codes defined for PIIS for HTTP Error code 400 (BAD_REQUEST).',
})

export type MessageCode400PIISSchema = Schema.Schema.Type<typeof MessageCode400PIISSchema>

export const TppMessage400PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode400PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage400PIISSchema = Schema.Schema.Type<typeof TppMessage400PIISSchema>

export const Error400NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage400PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
})

export type Error400NGPIISSchema = Schema.Schema.Type<typeof Error400NGPIISSchema>

export const MessageCode400PISSchema = Schema.Literals([
  'FORMAT_ERROR',
  'PARAMETER_NOT_CONSISTENT',
  'PARAMETER_NOT_SUPPORTED',
  'SERVICE_INVALID',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
  'RESOURCE_BLOCKED',
  'TIMESTAMP_INVALID',
  'PERIOD_INVALID',
  'SCA_METHOD_UNKNOWN',
  'SCA_INVALID',
  'CONSENT_UNKNOWN',
  'PAYMENT_FAILED',
  'EXECUTION_DATE_INVALID',
]).annotate({ description: 'Message codes defined for PIS for HTTP Error code 400 (BAD_REQUEST).' })

export type MessageCode400PISSchema = Schema.Schema.Type<typeof MessageCode400PISSchema>

export const TppMessage400PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode400PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage400PISSchema = Schema.Schema.Type<typeof TppMessage400PISSchema>

export const Error400NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage400PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
})

export type Error400NGPISSchema = Schema.Schema.Type<typeof Error400NGPISSchema>

export const MessageCode400SBSSchema = Schema.Literals([
  'FORMAT_ERROR',
  'PARAMETER_NOT_CONSISTENT',
  'PARAMETER_NOT_SUPPORTED',
  'SERVICE_INVALID',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
  'RESOURCE_BLOCKED',
  'TIMESTAMP_INVALID',
  'PERIOD_INVALID',
  'SCA_METHOD_UNKNOWN',
  'SCA_INVALID',
  'CONSENT_UNKNOWN',
  'REFERENCE_MIX_INVALID',
]).annotate({
  description: 'Message codes defined for signing baskets for HTTP Error code 400 (BAD_REQUEST).',
})

export type MessageCode400SBSSchema = Schema.Schema.Type<typeof MessageCode400SBSSchema>

export const TppMessage400SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode400SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage400SBSSchema = Schema.Schema.Type<typeof TppMessage400SBSSchema>

export const Error400NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage400SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
})

export type Error400NGSBSSchema = Schema.Schema.Type<typeof Error400NGSBSSchema>

export const Error400PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode400PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode400PIISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIIS.\n',
})

export type Error400PIISSchema = Schema.Schema.Type<typeof Error400PIISSchema>

export const Error400PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode400PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode400PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIS.\n',
})

export type Error400PISSchema = Schema.Schema.Type<typeof Error400PISSchema>

export const Error400SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode400SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode400SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for signing baskets.\n',
})

export type Error400SBSSchema = Schema.Schema.Type<typeof Error400SBSSchema>

export const MessageCode401AISSchema = Schema.Literals([
  'CERTIFICATE_INVALID',
  'ROLE_INVALID',
  'CERTIFICATE_EXPIRED',
  'CERTIFICATE_BLOCKED',
  'CERTIFICATE_REVOKE',
  'CERTIFICATE_MISSING',
  'SIGNATURE_INVALID',
  'SIGNATURE_MISSING',
  'CORPORATE_ID_INVALID',
  'PSU_CREDENTIALS_INVALID',
  'CONSENT_INVALID',
  'CONSENT_EXPIRED',
  'TOKEN_UNKNOWN',
  'TOKEN_INVALID',
  'TOKEN_EXPIRED',
]).annotate({
  description: 'Message codes defined for AIS for HTTP Error code 401 (UNAUTHORIZED).',
})

export type MessageCode401AISSchema = Schema.Schema.Type<typeof MessageCode401AISSchema>

export const Error401AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode401AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode401AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for AIS.\n',
})

export type Error401AISSchema = Schema.Schema.Type<typeof Error401AISSchema>

export const TppMessage401AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode401AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage401AISSchema = Schema.Schema.Type<typeof TppMessage401AISSchema>

export const Error401NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage401AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error401NGAISSchema = Schema.Schema.Type<typeof Error401NGAISSchema>

export const MessageCode401PIISSchema = Schema.Literals([
  'CERTIFICATE_INVALID',
  'ROLE_INVALID',
  'CERTIFICATE_EXPIRED',
  'CERTIFICATE_BLOCKED',
  'CERTIFICATE_REVOKE',
  'CERTIFICATE_MISSING',
  'SIGNATURE_INVALID',
  'SIGNATURE_MISSING',
  'CORPORATE_ID_INVALID',
  'PSU_CREDENTIALS_INVALID',
  'CONSENT_INVALID',
  'CONSENT_EXPIRED',
  'TOKEN_UNKNOWN',
  'TOKEN_INVALID',
  'TOKEN_EXPIRED',
]).annotate({
  description: 'Message codes defined for PIIS for HTTP Error code 401 (UNAUTHORIZED).',
})

export type MessageCode401PIISSchema = Schema.Schema.Type<typeof MessageCode401PIISSchema>

export const TppMessage401PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode401PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage401PIISSchema = Schema.Schema.Type<typeof TppMessage401PIISSchema>

export const Error401NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage401PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error401NGPIISSchema = Schema.Schema.Type<typeof Error401NGPIISSchema>

export const MessageCode401PISSchema = Schema.Literals([
  'CERTIFICATE_INVALID',
  'ROLE_INVALID',
  'CERTIFICATE_EXPIRED',
  'CERTIFICATE_BLOCKED',
  'CERTIFICATE_REVOKE',
  'CERTIFICATE_MISSING',
  'SIGNATURE_INVALID',
  'SIGNATURE_MISSING',
  'CORPORATE_ID_INVALID',
  'PSU_CREDENTIALS_INVALID',
  'CONSENT_INVALID',
  'CONSENT_EXPIRED',
  'TOKEN_UNKNOWN',
  'TOKEN_INVALID',
  'TOKEN_EXPIRED',
  'REQUIRED_KID_MISSING',
]).annotate({
  description: 'Message codes defined for PIS for HTTP Error code 401 (UNAUTHORIZED).',
})

export type MessageCode401PISSchema = Schema.Schema.Type<typeof MessageCode401PISSchema>

export const TppMessage401PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode401PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage401PISSchema = Schema.Schema.Type<typeof TppMessage401PISSchema>

export const Error401NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage401PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error401NGPISSchema = Schema.Schema.Type<typeof Error401NGPISSchema>

export const MessageCode401SBSSchema = Schema.Literals([
  'CERTIFICATE_INVALID',
  'ROLE_INVALID',
  'CERTIFICATE_EXPIRED',
  'CERTIFICATE_BLOCKED',
  'CERTIFICATE_REVOKE',
  'CERTIFICATE_MISSING',
  'SIGNATURE_INVALID',
  'SIGNATURE_MISSING',
  'CORPORATE_ID_INVALID',
  'PSU_CREDENTIALS_INVALID',
  'CONSENT_INVALID',
  'CONSENT_EXPIRED',
  'TOKEN_UNKNOWN',
  'TOKEN_INVALID',
  'TOKEN_EXPIRED',
]).annotate({
  description: 'Message codes defined for signing baskets for HTTP Error code 401 (UNAUTHORIZED).',
})

export type MessageCode401SBSSchema = Schema.Schema.Type<typeof MessageCode401SBSSchema>

export const TppMessage401SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode401SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage401SBSSchema = Schema.Schema.Type<typeof TppMessage401SBSSchema>

export const Error401NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage401SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error401NGSBSSchema = Schema.Schema.Type<typeof Error401NGSBSSchema>

export const Error401PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode401PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode401PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIIS.\n',
})

export type Error401PIISSchema = Schema.Schema.Type<typeof Error401PIISSchema>

export const Error401PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode401PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode401PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIS.\n',
})

export type Error401PISSchema = Schema.Schema.Type<typeof Error401PISSchema>

export const Error401SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode401SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode401SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for signing baskets.\n',
})

export type Error401SBSSchema = Schema.Schema.Type<typeof Error401SBSSchema>

export const MessageCode403AISSchema = Schema.Literals([
  'CONSENT_UNKNOWN',
  'SERVICE_BLOCKED',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
]).annotate({ description: 'Message codes defined for AIS for HTTP Error code 403 (FORBIDDEN).' })

export type MessageCode403AISSchema = Schema.Schema.Type<typeof MessageCode403AISSchema>

export const Error403AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode403AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode403AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for AIS.\n',
})

export type Error403AISSchema = Schema.Schema.Type<typeof Error403AISSchema>

export const TppMessage403AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode403AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage403AISSchema = Schema.Schema.Type<typeof TppMessage403AISSchema>

export const Error403NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage403AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
})

export type Error403NGAISSchema = Schema.Schema.Type<typeof Error403NGAISSchema>

export const MessageCode403PIISSchema = Schema.Literals([
  'CONSENT_UNKNOWN',
  'SERVICE_BLOCKED',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
]).annotate({ description: 'Message codes defined for PIIS for HTTP Error code 403 (FORBIDDEN).' })

export type MessageCode403PIISSchema = Schema.Schema.Type<typeof MessageCode403PIISSchema>

export const TppMessage403PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode403PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage403PIISSchema = Schema.Schema.Type<typeof TppMessage403PIISSchema>

export const Error403NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage403PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
})

export type Error403NGPIISSchema = Schema.Schema.Type<typeof Error403NGPIISSchema>

export const MessageCode403PISSchema = Schema.Literals([
  'CONSENT_UNKNOWN',
  'SERVICE_BLOCKED',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
  'PRODUCT_INVALID',
]).annotate({
  description: 'Message codes defined defined for PIS for PIS for HTTP Error code 403 (FORBIDDEN).',
})

export type MessageCode403PISSchema = Schema.Schema.Type<typeof MessageCode403PISSchema>

export const TppMessage403PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode403PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage403PISSchema = Schema.Schema.Type<typeof TppMessage403PISSchema>

export const Error403NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage403PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
})

export type Error403NGPISSchema = Schema.Schema.Type<typeof Error403NGPISSchema>

export const MessageCode403SBSSchema = Schema.Literals([
  'CONSENT_UNKNOWN',
  'SERVICE_BLOCKED',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
]).annotate({
  description: 'Message codes defined for signing baskets for HTTP Error code 403 (FORBIDDEN).',
})

export type MessageCode403SBSSchema = Schema.Schema.Type<typeof MessageCode403SBSSchema>

export const TppMessage403SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode403SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage403SBSSchema = Schema.Schema.Type<typeof TppMessage403SBSSchema>

export const Error403NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage403SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
})

export type Error403NGSBSSchema = Schema.Schema.Type<typeof Error403NGSBSSchema>

export const Error403PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode403PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode403PIISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIIS.\n',
})

export type Error403PIISSchema = Schema.Schema.Type<typeof Error403PIISSchema>

export const Error403PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode403PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode403PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIS.\n',
})

export type Error403PISSchema = Schema.Schema.Type<typeof Error403PISSchema>

export const Error403SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode403SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode403SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for signing baskets.\n',
})

export type Error403SBSSchema = Schema.Schema.Type<typeof Error403SBSSchema>

export const MessageCode404AISSchema = Schema.Literal('RESOURCE_UNKNOWN').annotate({
  description: 'Message codes defined for AIS for HTTP Error code 404 (NOT FOUND).',
})

export type MessageCode404AISSchema = Schema.Schema.Type<typeof MessageCode404AISSchema>

export const Error404AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode404AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode404AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for AIS.\n',
})

export type Error404AISSchema = Schema.Schema.Type<typeof Error404AISSchema>

export const TppMessage404AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode404AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage404AISSchema = Schema.Schema.Type<typeof TppMessage404AISSchema>

export const Error404NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage404AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
})

export type Error404NGAISSchema = Schema.Schema.Type<typeof Error404NGAISSchema>

export const MessageCode404PIISSchema = Schema.Literal('RESOURCE_UNKNOWN').annotate({
  description: 'Message codes defined for PIIS for HTTP Error code 404 (NOT FOUND).',
})

export type MessageCode404PIISSchema = Schema.Schema.Type<typeof MessageCode404PIISSchema>

export const TppMessage404PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode404PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage404PIISSchema = Schema.Schema.Type<typeof TppMessage404PIISSchema>

export const Error404NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage404PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
})

export type Error404NGPIISSchema = Schema.Schema.Type<typeof Error404NGPIISSchema>

export const MessageCode404PISSchema = Schema.Literals([
  'RESOURCE_UNKNOWN',
  'PRODUCT_UNKNOWN',
]).annotate({ description: 'Message codes defined for PIS for HTTP Error code 404 (NOT FOUND).' })

export type MessageCode404PISSchema = Schema.Schema.Type<typeof MessageCode404PISSchema>

export const TppMessage404PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode404PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage404PISSchema = Schema.Schema.Type<typeof TppMessage404PISSchema>

export const Error404NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage404PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
})

export type Error404NGPISSchema = Schema.Schema.Type<typeof Error404NGPISSchema>

export const MessageCode404SBSSchema = Schema.Literal('RESOURCE_UNKNOWN').annotate({
  description: 'Message codes defined for signing baskets for HTTP Error code 404 (NOT FOUND).',
})

export type MessageCode404SBSSchema = Schema.Schema.Type<typeof MessageCode404SBSSchema>

export const TppMessage404SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode404SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage404SBSSchema = Schema.Schema.Type<typeof TppMessage404SBSSchema>

export const Error404NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage404SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
})

export type Error404NGSBSSchema = Schema.Schema.Type<typeof Error404NGSBSSchema>

export const Error404PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode404PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode404PIISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIIS.\n',
})

export type Error404PIISSchema = Schema.Schema.Type<typeof Error404PIISSchema>

export const Error404PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode404PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode404PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIS.\n',
})

export type Error404PISSchema = Schema.Schema.Type<typeof Error404PISSchema>

export const Error404SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode404SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode404SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for signing baskets.\n',
})

export type Error404SBSSchema = Schema.Schema.Type<typeof Error404SBSSchema>

export const MessageCode405AISSchema = Schema.Literal('SERVICE_INVALID').annotate({
  description: 'Message codes defined for AIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export type MessageCode405AISSchema = Schema.Schema.Type<typeof MessageCode405AISSchema>

export const Error405AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode405AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode405AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for AIS.\n',
})

export type Error405AISSchema = Schema.Schema.Type<typeof Error405AISSchema>

export const TppMessage405AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode405AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage405AISSchema = Schema.Schema.Type<typeof TppMessage405AISSchema>

export const Error405NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage405AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error405NGAISSchema = Schema.Schema.Type<typeof Error405NGAISSchema>

export const MessageCode405PIISSchema = Schema.Literal('SERVICE_INVALID').annotate({
  description: 'Message codes defined for PIIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export type MessageCode405PIISSchema = Schema.Schema.Type<typeof MessageCode405PIISSchema>

export const TppMessage405PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode405PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage405PIISSchema = Schema.Schema.Type<typeof TppMessage405PIISSchema>

export const Error405NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage405PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error405NGPIISSchema = Schema.Schema.Type<typeof Error405NGPIISSchema>

export const MessageCode405PISSchema = Schema.Literal('SERVICE_INVALID').annotate({
  description:
    'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export type MessageCode405PISSchema = Schema.Schema.Type<typeof MessageCode405PISSchema>

export const TppMessage405PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode405PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage405PISSchema = Schema.Schema.Type<typeof TppMessage405PISSchema>

export const Error405NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage405PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error405NGPISSchema = Schema.Schema.Type<typeof Error405NGPISSchema>

export const MessageCode405PISCANCSchema = Schema.Literals([
  'CANCELLATION_INVALID',
  'SERVICE_INVALID',
]).annotate({
  description:
    'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export type MessageCode405PISCANCSchema = Schema.Schema.Type<typeof MessageCode405PISCANCSchema>

export const TppMessage405PISCANCSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode405PISCANCSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage405PISCANCSchema = Schema.Schema.Type<typeof TppMessage405PISCANCSchema>

export const Error405NGPISCANCSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage405PISCANCSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error405NGPISCANCSchema = Schema.Schema.Type<typeof Error405NGPISCANCSchema>

export const MessageCode405SBSSchema = Schema.Literal('SERVICE_INVALID').annotate({
  description: 'Message codes defined for SBS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export type MessageCode405SBSSchema = Schema.Schema.Type<typeof MessageCode405SBSSchema>

export const TppMessage405SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode405SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage405SBSSchema = Schema.Schema.Type<typeof TppMessage405SBSSchema>

export const Error405NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage405SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error405NGSBSSchema = Schema.Schema.Type<typeof Error405NGSBSSchema>

export const Error405PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode405PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode405PIISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIIS.\n',
})

export type Error405PIISSchema = Schema.Schema.Type<typeof Error405PIISSchema>

export const Error405PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode405PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode405PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIS.\n',
})

export type Error405PISSchema = Schema.Schema.Type<typeof Error405PISSchema>

export const Error405PISCANCSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode405PISCANCSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode405PISCANCSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for a pament cancelation (PIS).\n',
})

export type Error405PISCANCSchema = Schema.Schema.Type<typeof Error405PISCANCSchema>

export const Error405SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode405SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode405SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for signing baskets.\n',
})

export type Error405SBSSchema = Schema.Schema.Type<typeof Error405SBSSchema>

export const MessageCode406AISSchema = Schema.Literal('REQUESTED_FORMATS_INVALID').annotate({
  description: 'Message codes defined for AIS for HTTP Error code 406 (NOT ACCEPTABLE).',
})

export type MessageCode406AISSchema = Schema.Schema.Type<typeof MessageCode406AISSchema>

export const Error406AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode406AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode406AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 406 for AIS.\n',
})

export type Error406AISSchema = Schema.Schema.Type<typeof Error406AISSchema>

export const TppMessage406AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode406AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage406AISSchema = Schema.Schema.Type<typeof TppMessage406AISSchema>

export const Error406NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage406AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 406.\n',
})

export type Error406NGAISSchema = Schema.Schema.Type<typeof Error406NGAISSchema>

export const MessageCode409AISSchema = Schema.Literal('STATUS_INVALID').annotate({
  description: 'Message codes defined for AIS for HTTP Error code 409 (CONFLICT).',
})

export type MessageCode409AISSchema = Schema.Schema.Type<typeof MessageCode409AISSchema>

export const Error409AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode409AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode409AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for AIS.\n',
})

export type Error409AISSchema = Schema.Schema.Type<typeof Error409AISSchema>

export const TppMessage409AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode409AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage409AISSchema = Schema.Schema.Type<typeof TppMessage409AISSchema>

export const Error409NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage409AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  jsonSchemaExamples: [
    [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
  ],
})

export type Error409NGAISSchema = Schema.Schema.Type<typeof Error409NGAISSchema>

export const MessageCode409PIISSchema = Schema.Literal('STATUS_INVALID').annotate({
  description: 'Message codes defined for PIIS for HTTP Error code 409 (CONFLICT).',
})

export type MessageCode409PIISSchema = Schema.Schema.Type<typeof MessageCode409PIISSchema>

export const TppMessage409PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode409PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage409PIISSchema = Schema.Schema.Type<typeof TppMessage409PIISSchema>

export const Error409NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage409PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  jsonSchemaExamples: [
    [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
  ],
})

export type Error409NGPIISSchema = Schema.Schema.Type<typeof Error409NGPIISSchema>

export const MessageCode409PISSchema = Schema.Literal('STATUS_INVALID').annotate({
  description: 'Message codes defined for PIS for HTTP Error code 409 (CONFLICT).',
})

export type MessageCode409PISSchema = Schema.Schema.Type<typeof MessageCode409PISSchema>

export const TppMessage409PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode409PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage409PISSchema = Schema.Schema.Type<typeof TppMessage409PISSchema>

export const Error409NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage409PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  jsonSchemaExamples: [
    [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
  ],
})

export type Error409NGPISSchema = Schema.Schema.Type<typeof Error409NGPISSchema>

export const MessageCode409SBSSchema = Schema.Literals([
  'REFERENCE_STATUS_INVALID',
  'STATUS_INVALID',
]).annotate({
  description: 'Message codes defined for signing baskets for HTTP Error code 409 (CONFLICT).',
})

export type MessageCode409SBSSchema = Schema.Schema.Type<typeof MessageCode409SBSSchema>

export const TppMessage409SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode409SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage409SBSSchema = Schema.Schema.Type<typeof TppMessage409SBSSchema>

export const Error409NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage409SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  jsonSchemaExamples: [
    [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
  ],
})

export type Error409NGSBSSchema = Schema.Schema.Type<typeof Error409NGSBSSchema>

export const Error409PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode409PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode409PIISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIIS.\n',
})

export type Error409PIISSchema = Schema.Schema.Type<typeof Error409PIISSchema>

export const Error409PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode409PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode409PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIS.\n',
})

export type Error409PISSchema = Schema.Schema.Type<typeof Error409PISSchema>

export const Error409SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode409SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode409SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for signing baskets.\n',
})

export type Error409SBSSchema = Schema.Schema.Type<typeof Error409SBSSchema>

export const MessageCode429AISSchema = Schema.Literal('ACCESS_EXCEEDED').annotate({
  description: 'Message codes for HTTP Error code 429 (TOO MANY REQUESTS).',
})

export type MessageCode429AISSchema = Schema.Schema.Type<typeof MessageCode429AISSchema>

export const Error429AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode429AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807]\nin case of a HTTP error code 429 for.\n',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode429AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 429 for AIS.\n',
})

export type Error429AISSchema = Schema.Schema.Type<typeof Error429AISSchema>

export const TppMessage429AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode429AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage429AISSchema = Schema.Schema.Type<typeof TppMessage429AISSchema>

export const Error429NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage429AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 429.\n',
  jsonSchemaExamples: [
    [
      {
        category: 'ERROR',
        code: 'ACCESS_EXCEEDED',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
  ],
})

export type Error429NGAISSchema = Schema.Schema.Type<typeof Error429NGAISSchema>

export const MessageCode2XXSchema = Schema.Literal('WARNING').annotate({
  description: 'Message codes for HTTP Error codes 2XX.',
})

export type MessageCode2XXSchema = Schema.Schema.Type<typeof MessageCode2XXSchema>

export const LinksAccountDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    balances: Schema.optionalKey(HrefTypeSchema),
    transactions: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['balances', 'transactions'].includes(key) ||
          Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      'Links to the account, which can be directly used for retrieving account information from this dedicated account.\n\nLinks to "balances" and/or "transactions"\n\nThese links are only supported, when the corresponding consent has been already granted.\n',
  })

export type LinksAccountDetailsSchema = Schema.Schema.Type<typeof LinksAccountDetailsSchema>

export const LinksAccountReportSchema = Schema.StructWithRest(
  Schema.Struct({
    account: HrefTypeSchema,
    first: Schema.optionalKey(HrefTypeSchema),
    last: Schema.optionalKey(HrefTypeSchema),
    next: Schema.optionalKey(HrefTypeSchema),
    previous: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['account', 'first', 'last', 'next', 'previous'].includes(key) ||
        Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
    ),
  ),
)

export type LinksAccountReportSchema = Schema.Schema.Type<typeof LinksAccountReportSchema>

export const LinksAuthorisationConfirmationSchema = Schema.StructWithRest(
  Schema.Struct({ scaStatus: Schema.optionalKey(HrefTypeSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['scaStatus'].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP \ndefined extensions):\n\n- 'scaStatus': The link to retrieve the status of the corresponding transaction resource.\n",
  })

export type LinksAuthorisationConfirmationSchema = Schema.Schema.Type<
  typeof LinksAuthorisationConfirmationSchema
>

export const LinksCardAccountReportSchema = Schema.StructWithRest(
  Schema.Struct({
    card: Schema.optionalKey(HrefTypeSchema),
    cardAccount: Schema.optionalKey(HrefTypeSchema),
    first: Schema.optionalKey(HrefTypeSchema),
    last: Schema.optionalKey(HrefTypeSchema),
    next: Schema.optionalKey(HrefTypeSchema),
    previous: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['card', 'cardAccount', 'first', 'last', 'next', 'previous'].includes(key) ||
        Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
    ),
  ),
)

export type LinksCardAccountReportSchema = Schema.Schema.Type<typeof LinksCardAccountReportSchema>

export const LinksConsentsSchema = Schema.StructWithRest(
  Schema.Struct({
    confirmation: Schema.optionalKey(HrefTypeSchema),
    scaOAuth: Schema.optionalKey(HrefTypeSchema),
    scaRedirect: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    self: Schema.optionalKey(HrefTypeSchema),
    startAuthorisation: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithTransactionAuthorisation: Schema.optionalKey(HrefTypeSchema),
    status: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response (which might be extended by single ASPSPs as indicated in its XS2A\ndocumentation):\n  * 'scaRedirect': \n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the \n    PSU browser.\n  * 'scaOAuth': \n    In case of an OAuth2 based Redirect Approach, the ASPSP is transmitting the link where the configuration \n    of the OAuth2 Server is defined. \n    The configuration follows the OAuth 2.0 Authorisation Server Metadata specification. \n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n  * 'startAuthorisation': \n    In case, where an explicit start of the transaction authorisation is needed, \n    but no more data needs to be updated (no authentication method to be selected, \n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while selecting the authentication method. This link is contained under exactly the same conditions \n    as the data element 'scaMethods' \n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while authorising the transaction e.g. by uploading an OTP received by SMS.\n  * 'self': \n    The link to the Establish Account Information Consent resource created by this request. \n    This link can be used to retrieve the resource data. \n  * 'status': \n    The link to retrieve the status of the account information consent.\n  * 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource. \n    This link is only contained, if an authorisation sub-resource has been already created.\n",
  })

export type LinksConsentsSchema = Schema.Schema.Type<typeof LinksConsentsSchema>

export const LinksDownloadSchema = Schema.StructWithRest(
  Schema.Struct({ download: HrefTypeSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['download'].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      'A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response:\n  - "download": a link to a resource, where the transaction report might be downloaded from in\n  case where transaction reports have a huge size.\n\nRemark: This feature shall only be used where camt-data is requested which has a huge size.\n',
  })

export type LinksDownloadSchema = Schema.Schema.Type<typeof LinksDownloadSchema>

export const LinksGetConsentSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(HrefTypeSchema),
    'card-account': Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['account', 'card-account'].includes(key) ||
          Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      'A list of hyperlinks to be recognised by the TPP.\n\nLinks of type "account" and/or "cardAccount", depending on the nature of the consent.\n',
  })

export type LinksGetConsentSchema = Schema.Schema.Type<typeof LinksGetConsentSchema>

export const LinksPaymentInitiationSchema = Schema.StructWithRest(
  Schema.Struct({
    confirmation: Schema.optionalKey(HrefTypeSchema),
    scaOAuth: Schema.optionalKey(HrefTypeSchema),
    scaRedirect: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    self: Schema.optionalKey(HrefTypeSchema),
    startAuthorisation: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithTransactionAuthorisation: Schema.optionalKey(HrefTypeSchema),
    status: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP.\nThe actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when\nprocessing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n* 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the PSU browser.\n* 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation\n  Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server. \n* 'startAuthorisation': \n  In case, where an explicit start of the transaction authorisation is needed, but no more data needs to be updated \n  (no authentication method to be selected, no PSU identification nor PSU authentication data to be uploaded).\n* 'startAuthorisationWithPsuIdentification':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU identification data.\n* 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n* 'startAuthorisationWithAuthenticationMethodSelection':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  selecting the authentication method.\n  This link is contained under exactly the same conditions as the data element \"scaMethods\"\n* 'startAuthorisationWithTransactionAuthorisation':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  authorising the transaction e.g. by uploading an OTP received by SMS.\n* 'self':\n  The link to the payment initiation resource created by this request.\n  This link can be used to retrieve the resource data.\n* 'status':\n  The link to retrieve the transaction status of the payment initiation.\n* 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n  This link is only contained, if an authorisation sub-resource has been already created.\n",
    jsonSchemaExamples: [
      {
        scaRedirect: { href: 'https://www.testbank.com/asdfasdfasdf' },
        self: { href: '/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983' },
      },
    ],
  })

export type LinksPaymentInitiationSchema = Schema.Schema.Type<typeof LinksPaymentInitiationSchema>

export const LinksPaymentInitiationCancelSchema = Schema.StructWithRest(
  Schema.Struct({
    startAuthorisation: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'startAuthorisation',
            'startAuthorisationWithAuthenticationMethodSelection',
            'startAuthorisationWithEncryptedPsuAuthentication',
            'startAuthorisationWithPsuAuthentication',
            'startAuthorisationWithPsuIdentification',
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the\ndynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n  * 'startAuthorisation':\n    In case, where just the authorisation process of the cancellation needs to be started,\n    but no additional data needs to be updated for time being (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    In case where a PSU identification needs to be updated when starting the cancellation authorisation:\n    The link to the cancellation-authorisations end-point, where the cancellation sub-resource has to be \n    generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    In case of a yet to be created authorisation sub-resource: The link to the cancalation authorisation end-point,\n    where the authorisation sub-resource has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the cancellation-authorisation sub-resource has to be\n    generated while selecting the authentication method. This link is contained under exactly the same\n    conditions as the data element 'scaMethods'\n",
  })

export type LinksPaymentInitiationCancelSchema = Schema.Schema.Type<
  typeof LinksPaymentInitiationCancelSchema
>

export const LinksSelectPsuAuthenticationMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    authoriseTransaction: Schema.optionalKey(HrefTypeSchema),
    confirmation: Schema.optionalKey(HrefTypeSchema),
    scaOAuth: Schema.optionalKey(HrefTypeSchema),
    scaRedirect: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updatePsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updatePsuIdentification: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in\nthe response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\n**Remark:** This method can be applied before or after PSU identification.\nThis leads to many possible hyperlink responses.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the\n  configuration of the Authorisation Server can be retrieved.\n  The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'updatePsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n  - 'updateEncryptedPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication encrypted data needs to be uploaded.\n- 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n- 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  })

export type LinksSelectPsuAuthenticationMethodSchema = Schema.Schema.Type<
  typeof LinksSelectPsuAuthenticationMethodSchema
>

export const LinksSigningBasketSchema = Schema.Struct({
  scaOAuth: Schema.optionalKey(HrefTypeSchema),
  scaRedirect: Schema.optionalKey(HrefTypeSchema),
  scaStatus: Schema.optionalKey(HrefTypeSchema),
  self: Schema.optionalKey(HrefTypeSchema),
  startAuthorisation: Schema.optionalKey(HrefTypeSchema),
  startAuthorisationWithAuthenticationMethodSelection: Schema.optionalKey(HrefTypeSchema),
  startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
  startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
  startAuthorisationWithPsuIdentification: Schema.optionalKey(HrefTypeSchema),
  startAuthorisationWithTransactionAuthorisation: Schema.optionalKey(HrefTypeSchema),
  status: Schema.optionalKey(HrefTypeSchema),
}).annotate({
  description:
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n  * 'scaRedirect':\n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to\n    which to redirect the PSU browser.\n  * 'scaOAuth':\n    In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of\n    the Authorisation Server can be retrieved. The configuration follows the\n    OAuth 2.0 Authorisation Server Metadata specification.\n  * 'startAuthorisation':\n    In case, where an explicit start of the transaction authorisation is needed,\n    but no more data needs to be updated (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has\n    to be generated while uploading the encrypted PSU authentication data.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while selecting the authentication method.\n    This link is contained under exactly the same conditions as the data element 'scaMethods'\n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while authorising the transaction e.g. by uploading an\n    OTP received by SMS.\n  * 'self':\n    The link to the payment initiation resource created by this request.\n    This link can be used to retrieve the resource data.\n  * 'status':\n    The link to retrieve the transaction status of the payment initiation.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n    This link is only contained, if an authorisation sub-resource has been already created.\n",
})

export type LinksSigningBasketSchema = Schema.Schema.Type<typeof LinksSigningBasketSchema>

export const LinksStartScaProcessSchema = Schema.StructWithRest(
  Schema.Struct({
    authoriseTransaction: Schema.optionalKey(HrefTypeSchema),
    confirmation: Schema.optionalKey(HrefTypeSchema),
    scaOAuth: Schema.optionalKey(HrefTypeSchema),
    scaRedirect: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    selectAuthenticationMethod: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updatePsuIdentification: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n- 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n- 'selectAuthenticationMethod':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the selected authentication method needs to be uploaded.\n  This link is contained under exactly the same conditions as the data element 'scaMethods'.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  })

export type LinksStartScaProcessSchema = Schema.Schema.Type<typeof LinksStartScaProcessSchema>

export const LinksTransactionDetailsSchema = Schema.StructWithRest(
  Schema.Struct({ transactionDetails: HrefTypeSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['transactionDetails'].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
    ),
  ),
)

export type LinksTransactionDetailsSchema = Schema.Schema.Type<typeof LinksTransactionDetailsSchema>

export const LinksUpdatePsuAuthenticationSchema = Schema.StructWithRest(
  Schema.Struct({
    authoriseTransaction: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    selectAuthenticationMethod: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'authoriseTransaction',
            'scaStatus',
            'selectAuthenticationMethod',
            'updateAdditionalEncryptedPsuAuthentication',
            'updateAdditionalPsuAuthentication',
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. Might be contained, if several authentication methods\nare available for the PSU.\nType of links admitted in this response:\n  * 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n    This link is only contained in rare cases,\n    where such additional passwords are needed for PSU authentications.\n  * 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n    This link is only contained in rare cases, where such additional passwords are needed for PSU authentications.\n  * 'selectAuthenticationMethod':\n    This is a link to a resource, where the TPP can select the applicable second factor authentication\n    methods for the PSU, if there were several available authentication methods.\n    This link is only contained, if the PSU is already identified or authenticated with the first relevant\n    factor or alternatively an access token, if SCA is required and if the PSU has a choice between different\n    authentication methods.\n    If this link is contained, then there is also the data element 'scaMethods' contained in the response body.\n  * 'authoriseTransaction': \n    The link to the resource, where the \"Transaction authorisation request\" is sent to. \n    This is the link to the resource which will authorise the transaction by checking the SCA authentication \n    data within the Embedded SCA approach.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  })

export type LinksUpdatePsuAuthenticationSchema = Schema.Schema.Type<
  typeof LinksUpdatePsuAuthenticationSchema
>

export const LinksUpdatePsuIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    selectAuthenticationMethod: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['scaStatus', 'selectAuthenticationMethod'].includes(key) ||
          Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP\ndefined extensions):\n\n- 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n- 'selectAuthenticationMethod': This is a link to a resource, where the TPP can select the applicable second factor authentication methods for the PSU, if there are several available authentication methods and if the PSU is already sufficiently authenticated.. If this link is contained, then there is also the data element \"scaMethods\" contained in the response body.\n",
  })

export type LinksUpdatePsuIdentificationSchema = Schema.Schema.Type<
  typeof LinksUpdatePsuIdentificationSchema
>

export const AdditionalInformationAccessSchema = Schema.Struct({
  ownerName: Schema.optionalKey(
    Schema.Array(AccountReference16CHSchema).annotate({
      description:
        'Is asking for account owner name of the accounts referenced within. \nIf the array is empty in the request, the TPP is asking for the account \nowner name of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, balances or transactions shall be empty, if used.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the ownerName consent can be accepted by providing the accounts on which the ownerName will \nbe delivered. \nThis array can be empty.\n',
    }),
  ),
  trustedBeneficiaries: Schema.optionalKey(
    Schema.Array(AccountReference16CHSchema).annotate({
      description:
        'Optional if supported by API provider.\nIs asking for the trusted beneficiaries related to the accounts referenced within and related to the PSU.\nIf the array is empty in the request, the TPP is asking for the lists of trusted beneficiaries of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue by the PSU if also the account lists addressed \nby the tags “accounts”, “balances” or “transactions” are empty.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the trustedBeneficiaries consent can be accepted by providing the accounts on which the list of trusted beneficiaries will be delivered. \nThis array can be empty.\n',
    }),
  ),
}).annotate({
  description:
    'Optional if supported by API provider.\n\nIs asking for additional information as added within this structured object.\nThe usage of this data element requires at least one of the entries "accounts", \n"transactions" or "balances" also to be contained in the object. \nIf detailed accounts are referenced, it is required in addition that any account addressed within \nthe additionalInformation attribute is also addressed by at least one of the attributes "accounts", \n"transactions" or "balances".\n',
})

export type AdditionalInformationAccessSchema = Schema.Schema.Type<
  typeof AdditionalInformationAccessSchema
>

export const AccountAccessSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(AccountReference16CHSchema).annotate({
      description:
        'Is asking for detailed account information. \n\nIf the array is empty in a request, the TPP is asking for an accessible account list. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for balances, additionalInformation sub attributes or transactions shall be empty, if used.\n',
    }),
  ),
  additionalInformation: Schema.optionalKey(AdditionalInformationAccessSchema),
  allPsd2: Schema.optionalKey(
    Schema.Literals(['allAccounts', 'allAccountsWithOwnerName']).annotate({
      description:
        'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
    }),
  ),
  availableAccounts: Schema.optionalKey(
    Schema.Literals(['allAccounts', 'allAccountsWithOwnerName']).annotate({
      description:
        'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
    }),
  ),
  availableAccountsWithBalance: Schema.optionalKey(
    Schema.Literals(['allAccounts', 'allAccountsWithOwnerName']).annotate({
      description:
        'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
    }),
  ),
  balances: Schema.optionalKey(
    Schema.Array(AccountReference16CHSchema).annotate({
      description:
        'Is asking for balances of the addressed accounts.\n\nIf the array is empty in the request, the TPP is asking for the balances of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or transactions shall be empty, if used.\n',
    }),
  ),
  restrictedTo: Schema.optionalKey(
    Schema.Array(CashAccountTypeSchema).annotate({
      description:
        'If the TPP requests access to accounts via availableAccounts (List of available accounts), global \nor bank driven consents, the TPP may include this element to restrict access to the referred \naccount types. Absence of the element is interpreted as "no restriction" (therefore access to \naccounts of all types is requested). The element may only occur, if each of the elements \n  - accounts \n  - balances \n  - transactions \nis either not present or contains an empty array. \n',
    }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(AccountReference16CHSchema).annotate({
      description:
        'Is asking for transactions of the addressed accounts. \n\nIf the array is empty in the request, the TPP is asking for the transactions of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or balances shall be empty, if used.\n',
    }),
  ),
}).annotate({ description: 'Requested access services for a consent.\n' })

export type AccountAccessSchema = Schema.Schema.Type<typeof AccountAccessSchema>

export const BalanceTypeSchema = Schema.Literals([
  'closingBooked',
  'expected',
  'openingBooked',
  'interimAvailable',
  'interimBooked',
  'forwardAvailable',
  'nonInvoiced',
]).annotate({
  description:
    'The following balance types are defined:\n  - "closingBooked":\n    Balance of the account at the end of the pre-agreed account reporting period.\n    It is the sum of the opening booked balance at the beginning of the period and all entries booked\n    to the account during the pre-agreed account reporting period.\n\n    For card-accounts, this is composed of\n\n      - invoiced, but not yet paid entries\n\n  - "expected":\n    Balance composed of booked entries and pending items known at the time of calculation,\n    which projects the end of day balance if everything is booked on the account and no other entry is posted.\n    \n    For card accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries and\n      - pending items (not yet booked)\n    \n    For card-accounts:\n\n    "money to spend with the value of a pre-approved credit limit on the card account"\n\n  - "openingBooked":\n    Book balance of the account at the beginning of the account reporting period.\n    It always equals the closing book balance from the previous report.\n  - "interimAvailable":\n    Available balance calculated in the course of the account ?servicer?s business day,\n    at the time specified, and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation\n    time/period specified.\n    \n    For card-accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries\n  - "interimBooked":\n    Balance calculated in the course of the account servicer\'s business day, at the time specified,\n    and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation time/period\n    specified.\n  - "forwardAvailable":\n    Forward available balance of money that is at the disposal of the account owner on the date specified.\n  - "nonInvoiced":\n    Only for card accounts, to be checked yet.\n',
})

export type BalanceTypeSchema = Schema.Schema.Type<typeof BalanceTypeSchema>

export const BalanceSchema = Schema.Struct({
  balanceAmount: AmountSchema,
  balanceType: BalanceTypeSchema,
  creditLimitIncluded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag indicating if the credit limit of the corresponding account\nis included in the calculation of the balance, where applicable.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  lastChangeDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'This data element might be used to indicate e.g. with the expected or booked balance that no action is known\non the account, which is not yet booked.\n',
    }),
  ),
  lastCommittedTransaction: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        '"entryReference" of the last commited transaction to support the TPP in identifying whether all\nPSU transactions are already known.\n',
    }),
  ),
  referenceDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Indicates the date of the balance.' }),
  ),
}).annotate({ description: 'A single balance element.\n' })

export type BalanceSchema = Schema.Schema.Type<typeof BalanceSchema>

export const BalanceListSchema = Schema.Array(BalanceSchema).annotate({
  description:
    'A list of balances regarding this account, e.g. the current balance, the last booked balance.\nThe list might be restricted to the current balance.\n',
})

export type BalanceListSchema = Schema.Schema.Type<typeof BalanceListSchema>

export const BbanSchema = Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]{1,30}/)).annotate({
  description:
    'Basic Bank Account Number (BBAN) Identifier.\n\nThis data element can be used in the body of the consent request.\n  Message for retrieving account access consent from this account. This\n  data elements is used for payment accounts which have no IBAN.\n  ISO20022: Basic Bank Account Number (BBAN). \n  \n  Identifier used nationally by financial institutions, i.e., in individual countries, \n  generally as part of a National Account Numbering Scheme(s), \n  which uniquely identifies the account of a customer.\n',
  jsonSchemaExamples: ['BARC12345612345678'],
})

export type BbanSchema = Schema.Schema.Type<typeof BbanSchema>

export const DisplayNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Name of the account as defined by the PSU within online channels.\n' })

export type DisplayNameSchema = Schema.Schema.Type<typeof DisplayNameSchema>

export const MsisdnSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Mobile phone number.', jsonSchemaExamples: ['+49 170 1234567'] })

export type MsisdnSchema = Schema.Schema.Type<typeof MsisdnSchema>

export const OwnerNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description:
    'Name of the legal account owner. \nIf there is more than one owner, then e.g. two names might be noted here.\n\nFor a corporate account, the corporate name is used for this attribute.\nEven if supported by the ASPSP, the provision of this field might depend on the fact whether an explicit consent to this specific additional account information has been given by the PSU.\n',
  jsonSchemaExamples: ['John Doe'],
})

export type OwnerNameSchema = Schema.Schema.Type<typeof OwnerNameSchema>

export const AccountStatusSchema = Schema.Literals(['enabled', 'deleted', 'blocked']).annotate({
  description:
    'Account status. The value is one of the following:\n  - "enabled": account is available\n  - "deleted": account is terminated\n  - "blocked": account is blocked e.g. for legal reasons\nIf this field is not used, than the account is available in the sense of this specification.\n',
})

export type AccountStatusSchema = Schema.Schema.Type<typeof AccountStatusSchema>

export const AccountDetailsSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAccountDetailsSchema),
  balances: Schema.optionalKey(BalanceListSchema),
  bban: Schema.optionalKey(BbanSchema),
  bic: Schema.optionalKey(BicfiSchema),
  cashAccountType: Schema.optionalKey(CashAccountTypeSchema),
  currency: CurrencyCodeSchema,
  details: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
    }),
  ),
  displayName: Schema.optionalKey(DisplayNameSchema),
  iban: Schema.optionalKey(IbanSchema),
  linkedAccounts: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Case of a set of pending card transactions, the APSP will provide the relevant cash account the card is set up on.',
    }),
  ),
  msisdn: Schema.optionalKey(MsisdnSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Name of the account, as assigned by the ASPSP, in agreement with the account owner in order to provide an additional means of identification of the account.',
    }),
  ),
  ownerName: Schema.optionalKey(OwnerNameSchema),
  product: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description: 'Product name of the bank for this account, proprietary definition.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This shall be filled, if addressable resource are created by the ASPSP on the /accounts or /card-accounts endpoint.',
    }),
  ),
  status: Schema.optionalKey(AccountStatusSchema),
  usage: Schema.optionalKey(
    Schema.Literals(['PRIV', 'ORGA']).annotate({
      description:
        'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
    }),
  ),
}).annotate({
  description:
    'The ASPSP shall give at least one of the account reference identifiers:\n  - iban\n  - bban\n  - pan\n  - maskedPan\n  - msisdn\nIf the account is a multicurrency account currency code in "currency" is set to "XXX".\n',
})

export type AccountDetailsSchema = Schema.Schema.Type<typeof AccountDetailsSchema>

export const AccountIdSchema = Schema.String.annotate({
  description:
    'This identification is denoting the addressed account, where the transaction has been performed.',
  jsonSchemaExamples: ['qwer3456tzui7890'],
})

export type AccountIdSchema = Schema.Schema.Type<typeof AccountIdSchema>

export const AccountListSchema = Schema.Struct({
  accounts: Schema.Array(AccountDetailsSchema),
}).annotate({ description: 'List of accounts with details.\n' })

export type AccountListSchema = Schema.Schema.Type<typeof AccountListSchema>

export const AdditionalInformationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 500, {
    expected: 'a string of at most 500 characters',
  }),
).annotate({
  description:
    'Might be used by the ASPSP to transport additional transaction related information to the PSU\n',
  jsonSchemaExamples: ['Some additional transaction related information.'],
})

export type AdditionalInformationSchema = Schema.Schema.Type<typeof AdditionalInformationSchema>

export const DayOfExecutionSchema = Schema.Literals([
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
]).annotate({
  description:
    'Day of execution as string.\n\nThis string consists of up two characters.\nLeading zeroes are not allowed.\n\n31 is ultimo of the month.\n',
})

export type DayOfExecutionSchema = Schema.Schema.Type<typeof DayOfExecutionSchema>

export const EndDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'The last applicable day of execution.\nIf not given, it is an infinite standing order.\n',
})

export type EndDateSchema = Schema.Schema.Type<typeof EndDateSchema>

export const ExecutionRuleSchema = Schema.Literals(['following', 'preceding']).annotate({
  description:
    '"following" or "preceding" supported as values.\nThis data attribute defines the behaviour when recurring payment dates falls on a weekend or bank holiday.\nThe payment is then executed either the "preceding" or "following" working day.\nASPSP might reject the request due to the communicated value, if rules in Online-Banking are not supporting\nthis execution rule.\n',
})

export type ExecutionRuleSchema = Schema.Schema.Type<typeof ExecutionRuleSchema>

export const FrequencyCodeSchema = Schema.Literals([
  'Daily',
  'Weekly',
  'EveryTwoWeeks',
  'Monthly',
  'EveryTwoMonths',
  'Quarterly',
  'SemiAnnual',
  'Annual',
  'MonthlyVariable',
]).annotate({
  description:
    'The following codes from the "EventFrequency7Code" of ISO 20022 are supported:\n- "Daily"\n- "Weekly"\n- "EveryTwoWeeks"\n- "Monthly"\n- "EveryTwoMonths"\n- "Quarterly"\n- "SemiAnnual"\n- "Annual"\n- "MonthlyVariable"\n',
})

export type FrequencyCodeSchema = Schema.Schema.Type<typeof FrequencyCodeSchema>

export const MonthsOfExecutionSchema = Schema.Array(
  Schema.Literals(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']),
).annotate({
  description:
    'The format is following the regular expression \\d{1,2}. \nThe array is restricted to 11 entries. \nThe values contained in the array entries shall all be different and the maximum value of one entry is 12.\nThis attribute is contained if and only if the frequency equals "MonthlyVariable".\nExample: An execution on January, April and October each year is addressed by ["1", "4", "10"].\n',
})

export type MonthsOfExecutionSchema = Schema.Schema.Type<typeof MonthsOfExecutionSchema>

export const StartDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'The first applicable day of execution starting from this date is the first payment.\n',
})

export type StartDateSchema = Schema.Schema.Type<typeof StartDateSchema>

export const StandingOrderDetailsSchema = Schema.Struct({
  dayOfExecution: Schema.optionalKey(DayOfExecutionSchema),
  endDate: Schema.optionalKey(EndDateSchema),
  executionRule: Schema.optionalKey(ExecutionRuleSchema),
  frequency: FrequencyCodeSchema,
  limitAmount: Schema.optionalKey(AmountSchema),
  monthsOfExecution: Schema.optionalKey(MonthsOfExecutionSchema),
  multiplicator: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This is multiplying the given frequency resulting the exact frequency,\ne.g. Frequency=weekly and multiplicator=3 means every 3 weeks.\nRemark: This attribute is rarely supported in the market.\n',
    }),
  ),
  startDate: StartDateSchema,
  withinAMonthFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This element is only used in case of frequency equals "Monthly".\n\nIf this element equals false it has no effect.\nIf this element equals true, then the execution rule is overruled if the day of execution would fall into a different month using the execution rule.\n\nExample: executionRule equals "preceding", dayOfExecution equals "02" and the second of a month is a Sunday. \nIn this case, the transaction date would be on the last day of the month before.\n This would be overruled if withinAMonthFlag equals true and the payment is processed on Monday the third of the Month.\nRemark: This attribute is rarely supported in the market.\n',
    }),
  ),
}).annotate({ description: 'Details of underlying standing orders.\n' })

export type StandingOrderDetailsSchema = Schema.Schema.Type<typeof StandingOrderDetailsSchema>

export const AdditionalInformationStructuredSchema = Schema.Struct({
  standingOrderDetails: StandingOrderDetailsSchema,
}).annotate({
  description:
    'Is used if and only if the bookingStatus entry equals "information". \nEvery active standing order related to the dedicated payment account result into one entry.\n',
})

export type AdditionalInformationStructuredSchema = Schema.Schema.Type<
  typeof AdditionalInformationStructuredSchema
>

export const BankTransactionCodeSchema = Schema.String.annotate({
  description:
    "Bank transaction code as used by the ASPSP and using the sub elements of this structured code defined by ISO 20022.\n\nThis code type is concatenating the three ISO20022 Codes\n  * Domain Code,\n  * Family Code, and\n  * SubFamiliy Code\nby hyphens, resulting in 'DomainCode'-'FamilyCode'-'SubFamilyCode'.\n",
  jsonSchemaExamples: ['PMNT-RDDT-ESDD'],
})

export type BankTransactionCodeSchema = Schema.Schema.Type<typeof BankTransactionCodeSchema>

export const BookingDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'The date when an entry is posted to an account on the ASPSPs books.\n' })

export type BookingDateSchema = Schema.Schema.Type<typeof BookingDateSchema>

export const EntryDetailsSchema = Schema.Array(EntryDetailsElementSchema).annotate({
  description:
    'Might be used by the ASPSP to transport details about transactions within a batch.\n',
})

export type EntryDetailsSchema = Schema.Schema.Type<typeof EntryDetailsSchema>

export const EntryReferenceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Is the identification of the transaction as used e.g. for reference for deltafunction on application level.\nThe same identification as for example used within camt.05x messages.\n',
})

export type EntryReferenceSchema = Schema.Schema.Type<typeof EntryReferenceSchema>

export const ProprietaryBankTransactionCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Proprietary bank transaction code as used within a community or within an ASPSP e.g.\nfor MT94x based transaction reports.\n',
})

export type ProprietaryBankTransactionCodeSchema = Schema.Schema.Type<
  typeof ProprietaryBankTransactionCodeSchema
>

export const RemittanceInformationStructuredMax140Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({ description: 'Structured remittance information Max\n' })

export type RemittanceInformationStructuredMax140Schema = Schema.Schema.Type<
  typeof RemittanceInformationStructuredMax140Schema
>

export const TransactionIdSchema = Schema.String.annotate({
  description:
    'This identification is given by the attribute transactionId of the corresponding entry of a transaction list.\n',
  jsonSchemaExamples: ['3dc3d5b3-7023-4848-9853-f5400a64e80f'],
})

export type TransactionIdSchema = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionsSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksTransactionDetailsSchema),
  additionalInformation: Schema.optionalKey(AdditionalInformationSchema),
  additionalInformationStructured: Schema.optionalKey(AdditionalInformationStructuredSchema),
  balanceAfterTransaction: Schema.optionalKey(BalanceSchema),
  bankTransactionCode: Schema.optionalKey(BankTransactionCodeSchema),
  batchIndicator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this indicator equals true, then the related entry is a batch entry.\n',
    }),
  ),
  batchNumberOfTransactions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Shall be used if and only if the batchIndicator is contained and equals true.\n',
    }),
  ),
  bookingDate: Schema.optionalKey(BookingDateSchema),
  checkId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Identification of a Cheque.' }),
  ),
  creditorAccount: Schema.optionalKey(AccountReference16CHSchema),
  creditorAgent: Schema.optionalKey(BicfiSchema),
  creditorId: Schema.optionalKey(CreditorIdSchema),
  creditorName: Schema.optionalKey(CreditorNameSchema),
  currencyExchange: Schema.optionalKey(ReportExchangeRateListSchema),
  debtorAccount: Schema.optionalKey(AccountReference16CHSchema),
  debtorAgent: Schema.optionalKey(BicfiSchema),
  debtorName: Schema.optionalKey(DebtorNameSchema),
  endToEndId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Unique end to end identity.' }),
  ),
  entryDetails: Schema.optionalKey(EntryDetailsSchema),
  entryReference: Schema.optionalKey(EntryReferenceSchema),
  mandateId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Identification of Mandates, e.g. a SEPA Mandate ID.' }),
  ),
  proprietaryBankTransactionCode: Schema.optionalKey(ProprietaryBankTransactionCodeSchema),
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredMax140Schema),
  remittanceInformationStructuredArray: Schema.optionalKey(
    RemittanceInformationStructuredArraySchema,
  ),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  remittanceInformationUnstructuredArray: Schema.optionalKey(
    RemittanceInformationUnstructuredArraySchema,
  ),
  transactionAmount: AmountSchema,
  transactionId: Schema.optionalKey(TransactionIdSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
  valueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The Date at which assets become available to the account owner in case of a credit.',
    }),
  ),
}).annotate({ description: 'Transaction details.' })

export type TransactionsSchema = Schema.Schema.Type<typeof TransactionsSchema>

export const TransactionListSchema = Schema.Array(TransactionsSchema).annotate({
  description: 'Array of transaction details.',
})

export type TransactionListSchema = Schema.Schema.Type<typeof TransactionListSchema>

export const AccountReportSchema = Schema.Struct({
  _links: LinksAccountReportSchema,
  booked: Schema.optionalKey(TransactionListSchema),
  information: Schema.optionalKey(TransactionListSchema),
  pending: Schema.optionalKey(TransactionListSchema),
}).annotate({
  description:
    'JSON based account report.\nThis account report contains transactions resulting from the query parameters.\n\n\'booked\' shall be contained if bookingStatus parameter is set to "booked" or "both".\n\n\'pending\' is not contained if the bookingStatus parameter is set to "booked" or "information".\n\n\'information\' Only contained if the bookingStatus is set to "information" and if supported by ASPSP.\n',
})

export type AccountReportSchema = Schema.Schema.Type<typeof AccountReportSchema>

export const CountryCodeSchema = Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
  description: 'ISO 3166 ALPHA2 country code.',
  jsonSchemaExamples: ['SE'],
})

export type CountryCodeSchema = Schema.Schema.Type<typeof CountryCodeSchema>

export const AddressSchema = Schema.Struct({
  buildingNumber: Schema.optionalKey(Schema.String),
  country: CountryCodeSchema,
  postCode: Schema.optionalKey(Schema.String),
  streetName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ),
  ),
  townName: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      buildingnNumber: '89',
      country: 'FR',
      postCode: '75000',
      streetName: 'rue blue',
      townName: 'Paris',
    },
  ],
})

export type AddressSchema = Schema.Schema.Type<typeof AddressSchema>

export const AuthenticationMethodIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'An identification provided by the ASPSP for the later identification of the authentication method selection.\n',
  jsonSchemaExamples: ['myAuthenticationID'],
})

export type AuthenticationMethodIdSchema = Schema.Schema.Type<typeof AuthenticationMethodIdSchema>

export const AuthenticationTypeSchema = Schema.Literals([
  'SMS_OTP',
  'CHIP_OTP',
  'PHOTO_OTP',
  'PUSH_OTP',
  'SMTP_OTP',
]).annotate({
  description:
    "Type of the authentication method.\n\nMore authentication types might be added during implementation projects and documented in the ASPSP documentation.\n\n  - 'SMS_OTP': An SCA method, where an OTP linked to the transaction to be authorised is sent to the PSU through a SMS channel.\n  - 'CHIP_OTP': An SCA method, where an OTP is generated by a chip card, e.g. a TOP derived from an EMV cryptogram. \n    To contact the card, the PSU normally needs a (handheld) device. \n    With this device, the PSU either reads the challenging data through a visual interface like flickering or \n    the PSU types in the challenge through the device key pad. \n    The device then derives an OTP from the challenge data and displays the OTP to the PSU.\n  - 'PHOTO_OTP': An SCA method, where the challenge is a QR code or similar encoded visual data\n    which can be read in by a consumer device or specific mobile app.\n    The device resp. the specific app than derives an OTP from the visual challenge data and displays\n    the OTP to the PSU.\n  - 'PUSH_OTP': An OTP is pushed to a dedicated authentication APP and displayed to the PSU.\n  - 'SMTP_OTP': An OTP is sent via email to the PSU.\n",
})

export type AuthenticationTypeSchema = Schema.Schema.Type<typeof AuthenticationTypeSchema>

export const AuthenticationObjectSchema = Schema.Struct({
  authenticationMethodId: AuthenticationMethodIdSchema,
  authenticationType: AuthenticationTypeSchema,
  authenticationVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Depending on the "authenticationType".\nThis version can be used by differentiating authentication tools used within performing OTP generation in the same authentication type.\nThis version can be referred to in the ASPSP?s documentation.\n',
    }),
  ),
  explanation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Detailed information about the SCA method for the PSU.\n',
      jsonSchemaExamples: ['Detailed information about the SCA method for the PSU.'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the name of the authentication method defined by the PSU in the Online Banking frontend of the ASPSP.\nAlternatively this could be a description provided by the ASPSP like "SMS OTP on phone +49160 xxxxx 28".\nThis name shall be used by the TPP when presenting a list of authentication methods to the PSU, if available.\n',
      jsonSchemaExamples: ['SMS OTP on phone +49160 xxxxx 28'],
    }),
  ),
}).annotate({ description: 'Authentication object.\n' })

export type AuthenticationObjectSchema = Schema.Schema.Type<typeof AuthenticationObjectSchema>

export const AuthorisationConfirmationSchema = Schema.Struct({
  confirmationCode: Schema.String.annotate({
    description: 'Confirmation Code as retrieved by the TPP from the redirect based SCA process.',
  }),
}).annotate({ description: 'Content of the body of an authorisation confirmation request\n' })

export type AuthorisationConfirmationSchema = Schema.Schema.Type<
  typeof AuthorisationConfirmationSchema
>

export const PsuMessageTextSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 500, {
    expected: 'a string of at most 500 characters',
  }),
).annotate({ description: 'Text to be displayed to the PSU.' })

export type PsuMessageTextSchema = Schema.Schema.Type<typeof PsuMessageTextSchema>

export const ScaStatusAuthorisationConfirmationSchema = Schema.Literals([
  'finalised',
  'failed',
]).annotate({
  description:
    "This data element is containing information about the status of the SCA method in an authorisation confirmation response. \n\nThe following codes are defined for this data type.\n\n  * 'finalised': if the transaction authorisation and confirmation was successfule.\n  * 'failed': if the transaction authorisation or confirmation was not successful.\n",
})

export type ScaStatusAuthorisationConfirmationSchema = Schema.Schema.Type<
  typeof ScaStatusAuthorisationConfirmationSchema
>

export const AuthorisationConfirmationResponseSchema = Schema.Struct({
  _links: LinksAuthorisationConfirmationSchema,
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaStatus: ScaStatusAuthorisationConfirmationSchema,
}).annotate({ description: 'Body of the JSON response for an authorisation confirmation request.' })

export type AuthorisationConfirmationResponseSchema = Schema.Schema.Type<
  typeof AuthorisationConfirmationResponseSchema
>

export const AuthorisationIdSchema = Schema.String.annotate({
  description: 'Resource identification of the related SCA.',
  jsonSchemaExamples: ['123auth456'],
})

export type AuthorisationIdSchema = Schema.Schema.Type<typeof AuthorisationIdSchema>

export const AuthorisationsListSchema = Schema.Array(AuthorisationIdSchema).annotate({
  description: 'An array of all authorisationIds.',
})

export type AuthorisationsListSchema = Schema.Schema.Type<typeof AuthorisationsListSchema>

export const AuthorisationsSchema = Schema.Struct({
  authorisationIds: AuthorisationsListSchema,
}).annotate({ description: 'An array of all authorisationIds.' })

export type AuthorisationsSchema = Schema.Schema.Type<typeof AuthorisationsSchema>

export const AuthorizationSchema = Schema.String.annotate({
  description: 'Authorization by OAuth2 based Protocol.\n',
})

export type AuthorizationSchema = Schema.Schema.Type<typeof AuthorizationSchema>

export const BasketIdSchema = Schema.String.annotate({
  description: 'Resource identification of the generated signing basket resource.',
  jsonSchemaExamples: ['1234-basket-567'],
})

export type BasketIdSchema = Schema.Schema.Type<typeof BasketIdSchema>

export const BatchBookingPreferredSchema = Schema.Boolean.annotate({
  description:
    "If this element equals 'true', the PSU prefers only one booking entry.\nIf this element equals 'false', the PSU prefers individual booking of all contained individual transactions.\n\nThe ASPSP will follow this preference according to contracts agreed on with the PSU.\n",
  jsonSchemaExamples: [false],
})

export type BatchBookingPreferredSchema = Schema.Schema.Type<typeof BatchBookingPreferredSchema>

export const ChargeBearerSchema = Schema.Literals(['DEBT', 'CRED', 'SHAR', 'SLEV']).annotate({
  description: 'Charge Bearer. ChargeBearerType1Code from ISO20022.',
})

export type ChargeBearerSchema = Schema.Schema.Type<typeof ChargeBearerSchema>

export const PostalAddress6CHSchema = Schema.Struct({
  addressLine1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ),
  ),
  addressLine2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ),
  ),
  buildingNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ),
  ),
  country: Schema.optionalKey(CountryCodeSchema),
  postCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ),
  ),
  streetName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ),
  ),
  townName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
}).annotate({
  description:
    'as in ISO pain.001.001.03.ch.02 PostalAddress6\nIf possible structured. Simultaneous use of the structured elements <StrtNm>/ <BldgNb>/<PstCd>/<TwnNm> and the unstructured element <AdrLine> is not permitted.\nas in ISO pain.001.001.03.ch.02 PostalAddress6-CH\n',
})

export type PostalAddress6CHSchema = Schema.Schema.Type<typeof PostalAddress6CHSchema>

export const InstitutionalIdentification2Schema = Schema.Struct({
  clearingSystemIdCode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 5, {
      expected: 'a string of at most 5 characters',
    }),
  ),
  clearingSystemMemberId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ),
}).annotate({
  description:
    'Institiutional identification of a bank (Clearing System Member ID)\nadapted from ISO pain.001.001.03.ch.02 ClearingSystemMemberIdentification2\n',
})

export type InstitutionalIdentification2Schema = Schema.Schema.Type<
  typeof InstitutionalIdentification2Schema
>

export const CreditorAgent7CHSchema = Schema.Struct({
  address: Schema.optionalKey(PostalAddress6CHSchema),
  bic: Schema.optionalKey(BicfiSchema),
  iid: Schema.optionalKey(InstitutionalIdentification2Schema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
}).annotate({
  description:
    'Reference to an creditorAgent by either\n  * BIC, of the creditor bank, or\n  * IID, of the creditor bank, or\n  * IID and optional name and address of the creditor bank or\n  * Name and address of the creditor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH\n',
})

export type CreditorAgent7CHSchema = Schema.Schema.Type<typeof CreditorAgent7CHSchema>

export const CreditorAgentNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Creditor agent name.', jsonSchemaExamples: ['Creditor Id 1234'] })

export type CreditorAgentNameSchema = Schema.Schema.Type<typeof CreditorAgentNameSchema>

export const CreditorNameAndAddressSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description: 'Creditor Name and Address in a free text field.',
  jsonSchemaExamples: ['Max Masters, Main Street 1, 12345 City, Example Country'],
})

export type CreditorNameAndAddressSchema = Schema.Schema.Type<typeof CreditorNameAndAddressSchema>

export const DebtorIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Debtor Id.', jsonSchemaExamples: ['Debtor Id 1234'] })

export type DebtorIdSchema = Schema.Schema.Type<typeof DebtorIdSchema>

export const ExchangeRateInformation1Schema = Schema.Struct({
  contractIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  exchangeRate: Schema.optionalKey(Schema.String),
  rateType: Schema.optionalKey(Schema.Literals(['SPOT', 'SALE', 'AGRD'])),
}).annotate({ description: 'as in ISO pain.001.001.03.ch.02 ExchangeRateInformation1' })

export type ExchangeRateInformation1Schema = Schema.Schema.Type<
  typeof ExchangeRateInformation1Schema
>

export const ExternalServiceLevel1CodeSchema = Schema.Literals([
  'SEPA',
  'PRPT',
  'SDVA',
  'URGP',
]).annotate({
  description:
    'Specifies the external service level code in the format of character string with a maximum length of 4 characters.',
})

export type ExternalServiceLevel1CodeSchema = Schema.Schema.Type<
  typeof ExternalServiceLevel1CodeSchema
>

export const PaymentInitiationBulkElementJsonSchema = Schema.Struct({
  chargeBearer: Schema.optionalKey(ChargeBearerSchema),
  creditorAccount: AccountReference16CHSchema,
  creditorAddress: Schema.optionalKey(AddressSchema),
  creditorAgent: Schema.optionalKey(CreditorAgent7CHSchema),
  creditorAgentName: Schema.optionalKey(CreditorAgentNameSchema),
  creditorId: Schema.optionalKey(CreditorIdSchema),
  creditorName: CreditorNameSchema,
  creditorNameAndAddress: Schema.optionalKey(CreditorNameAndAddressSchema),
  debtorId: Schema.optionalKey(DebtorIdSchema),
  debtorName: DebtorNameSchema,
  endToEndIdentification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ),
  equivalentAmount: Schema.optionalKey(AmountSchema),
  exchangeRateInformation: Schema.optionalKey(ExchangeRateInformation1Schema),
  instructedAmount: Schema.optionalKey(AmountSchema),
  intermediaryAgent: Schema.optionalKey(BicfiSchema),
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  serviceLevel: Schema.optionalKey(ExternalServiceLevel1CodeSchema),
  transactionCurrency: Schema.optionalKey(CurrencyCodeSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
}).annotate({
  description:
    'Generic body for a bulk payment initation entry.\n\nThe bulk entry type is a type which follows the JSON formats for the supported products for single payments\nexcluding the data elements (if supported):\n  * debtorAccount\n  * requestedExecutionDate,\n  * requestedExecutionTime.\nThese data elements may not be contained in any bulk entry.\n\nThis data object can be used to represent valid bulk payment initiations entry for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
})

export type PaymentInitiationBulkElementJsonSchema = Schema.Schema.Type<
  typeof PaymentInitiationBulkElementJsonSchema
>

export const TransactionStatusSchema = Schema.Literals([
  'ACCC',
  'ACCP',
  'ACSC',
  'ACSP',
  'ACTC',
  'ACWC',
  'ACWP',
  'RCVD',
  'PDNG',
  'RJCT',
  'CANC',
  'ACFC',
  'PATC',
  'PART',
]).annotate({
  description:
    "The transaction status is filled with codes of the ISO 20022 data table:\n- 'ACCC': 'AcceptedSettlementCompleted' -\n  Settlement on the creditor's account has been completed.\n- 'ACCP': 'AcceptedCustomerProfile' -\n  Preceding check of technical validation was successful.\n  Customer profile check was also successful.\n- 'ACSC': 'AcceptedSettlementCompleted' -\n  Settlement on the debtoro?=s account has been completed.\n\n  **Usage:** this can be used by the first agent to report to the debtor that the transaction has been completed.\n\n  **Warning:** this status is provided for transaction status reasons, not for financial information.\n  It can only be used after bilateral agreement.\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'ACWP': 'AcceptedWithoutPosting' -\n  Payment instruction included in the credit transfer is accepted without being posted to the creditor customero?=s account.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'PDNG': 'Pending' -\n  Payment initiation or individual transaction included in the payment initiation is pending.\n  Further checks and status update will be performed.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n- 'CANC': 'Cancelled'\n  Payment initiation has been cancelled before execution\n  Remark: This codeis accepted as new code by ISO20022.\n- 'ACFC': 'AcceptedFundsChecked' -\n  Preceding check of technical validation and customer profile was successful and an automatic funds check was positive .\n  Remark: This code is accepted as new code by ISO20022.\n- 'PATC': 'PartiallyAcceptedTechnical'\n  Correct The payment initiation needs multiple authentications, where some but not yet all have been performed. Syntactical and semantical validations are successful.\n  Remark: This code is accepted as new code by ISO20022.\n- 'PART': 'PartiallyAccepted' -\n  A number of transactions have been accepted, whereas another number of transactions have not yet achieved 'accepted' status.\n  Remark: This code may be used only in case of bulk payments. It is only used in a situation where all mandated authorisations have been applied, but some payments have been rejected.\n",
  jsonSchemaExamples: ['ACCP'],
})

export type TransactionStatusSchema = Schema.Schema.Type<typeof TransactionStatusSchema>

export const BulkPaymentInitiationWithStatusResponseSchema = Schema.Struct({
  acceptorTransactionDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  batchBookingPreferred: Schema.optionalKey(BatchBookingPreferredSchema),
  debtorAccount: AccountReference16CHSchema,
  paymentInformationId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  payments: Schema.Array(PaymentInitiationBulkElementJsonSchema).annotate({
    description:
      'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
  }),
  requestedExecutionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transactionStatus: Schema.optionalKey(TransactionStatusSchema),
}).annotate({
  description:
    'Generic JSON response body consistion of the corresponding bulk payment initation JSON body together with an optional transaction status field.\n',
})

export type BulkPaymentInitiationWithStatusResponseSchema = Schema.Schema.Type<
  typeof BulkPaymentInitiationWithStatusResponseSchema
>

export const DebtorAgent7CHSchema = Schema.Struct({
  bic: Schema.optionalKey(BicfiSchema),
  iid: Schema.optionalKey(InstitutionalIdentification2Schema),
}).annotate({
  description:
    'Reference to an debtorAgent by either\n  * BIC, of the debtor bank, or\n  * IID, of the debtor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH_BicOrClrId\n',
})

export type DebtorAgent7CHSchema = Schema.Schema.Type<typeof DebtorAgent7CHSchema>

export const BulkPaymentInitiationJsonSchema = Schema.Struct({
  batchBookingPreferred: Schema.optionalKey(BatchBookingPreferredSchema),
  debtorAccount: AccountReference16CHSchema,
  debtorAgent: DebtorAgent7CHSchema,
  payments: Schema.Array(PaymentInitiationBulkElementJsonSchema).annotate({
    description:
      'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
  }),
  requestedExecutionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  requestedExecutionTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  description:
    'Generic Body for a bulk payment initation via JSON.\n\npaymentInformationId is contained in code but commented since it is n.a.\nand not all ASPSP are able to support this field now.\nIn a later version the field will be mandatory.\n',
})

export type BulkPaymentInitiationJsonSchema = Schema.Schema.Type<
  typeof BulkPaymentInitiationJsonSchema
>

export const Camt052Schema = Schema.String.annotate({ description: 'camt.052 XML message.\n' })

export type Camt052Schema = Schema.Schema.Type<typeof Camt052Schema>

export const Camt053Schema = Schema.String.annotate({
  description: 'camt.053 XML message.\n',
  jsonSchemaExamples: [{ $ref: '#/components/examples/camt.053_simple_xml' }],
})

export type Camt053Schema = Schema.Schema.Type<typeof Camt053Schema>

export const Camt054Schema = Schema.String.annotate({ description: 'camt.054 XML message.\n' })

export type Camt054Schema = Schema.Schema.Type<typeof Camt054Schema>

export const CardAcceptorPhoneSchema = Schema.String.check(
  Schema.isPattern(/\+[0-9]{1,3}\-[0-9()+\-]{1,30}/),
).annotate({
  description:
    'Merchant phone number\nIt consists of a "+" followed by the country code (from 1 to 3 characters) then a "-" and finally, any\ncombination of numbers, "(", ")", "+" and "-" (up to 30 characters).\npattern according to ISO20022 \\+[0-9]{1,3}-[0-9()+\\-]{1,30}\n',
})

export type CardAcceptorPhoneSchema = Schema.Schema.Type<typeof CardAcceptorPhoneSchema>

export const DebitAccountingSchema = Schema.Boolean.annotate({
  description:
    'If true, the amounts of debits on the reports are quoted positive with the related consequence for balances.\nIf false, the amount of debits on the reports are quoted negative.\n',
})

export type DebitAccountingSchema = Schema.Schema.Type<typeof DebitAccountingSchema>

export const MaskedPanSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description: 'Masked Primary Account Number.\n',
  jsonSchemaExamples: ['123456xxxxxx1234'],
})

export type MaskedPanSchema = Schema.Schema.Type<typeof MaskedPanSchema>

export const CardAccountDetailsSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAccountDetailsSchema),
  balances: Schema.optionalKey(BalanceListSchema),
  creditLimit: Schema.optionalKey(AmountSchema),
  currency: CurrencyCodeSchema,
  debitAccounting: Schema.optionalKey(DebitAccountingSchema),
  details: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
    }),
  ),
  displayName: Schema.optionalKey(DisplayNameSchema),
  maskedPan: MaskedPanSchema,
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Name of the account, as assigned by the ASPSP, \nin agreement with the account owner in order to provide an additional means of identification of the account.\n',
    }),
  ),
  ownerName: Schema.optionalKey(OwnerNameSchema),
  product: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description: 'Product Name of the Bank for this account, proprietary definition.\n',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the data element to be used in the path when retrieving data from a dedicated account.\nThis shall be filled, if addressable resource are created by the ASPSP on the /card-accounts endpoint.\n',
    }),
  ),
  status: Schema.optionalKey(AccountStatusSchema),
  usage: Schema.optionalKey(
    Schema.Literals(['PRIV', 'ORGA']).annotate({
      description:
        'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
    }),
  ),
}).annotate({ description: 'Card account details.\n' })

export type CardAccountDetailsSchema = Schema.Schema.Type<typeof CardAccountDetailsSchema>

export const CardAccountListSchema = Schema.Struct({
  cardAccounts: Schema.Array(CardAccountDetailsSchema),
}).annotate({ description: 'List of card accounts with details.\n' })

export type CardAccountListSchema = Schema.Schema.Type<typeof CardAccountListSchema>

export const CardTransactionIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Unique end to end identity.' })

export type CardTransactionIdSchema = Schema.Schema.Type<typeof CardTransactionIdSchema>

export const MerchantCategoryCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 4, { expected: 'a string of 4 characters' }),
).annotate({ description: 'Merchant category code.' })

export type MerchantCategoryCodeSchema = Schema.Schema.Type<typeof MerchantCategoryCodeSchema>

export const TerminalIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Identification of the Terminal, where the card has been used.' })

export type TerminalIdSchema = Schema.Schema.Type<typeof TerminalIdSchema>

export const TransactionDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'Date of the actual card transaction.' })

export type TransactionDateSchema = Schema.Schema.Type<typeof TransactionDateSchema>

export const CardTransactionSchema = Schema.Struct({
  acceptorTransactionDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of the actual card transaction within the acceptance system',
    }),
  ),
  bookingDate: Schema.optionalKey(BookingDateSchema),
  cardAcceptorAddress: Schema.optionalKey(AddressSchema),
  cardAcceptorId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  cardAcceptorPhone: Schema.optionalKey(CardAcceptorPhoneSchema),
  cardTransactionId: Schema.optionalKey(CardTransactionIdSchema),
  currencyExchange: Schema.optionalKey(ReportExchangeRateListSchema),
  invoiced: Schema.optionalKey(Schema.Boolean),
  markupFee: Schema.optionalKey(AmountSchema),
  markupFeePercentage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.3'] })),
  maskedPAN: Schema.optionalKey(MaskedPanSchema),
  merchantCategoryCode: Schema.optionalKey(MerchantCategoryCodeSchema),
  originalAmount: Schema.optionalKey(AmountSchema),
  proprietaryBankTransactionCode: Schema.optionalKey(ProprietaryBankTransactionCodeSchema),
  terminalId: Schema.optionalKey(TerminalIdSchema),
  transactionAmount: AmountSchema,
  transactionDate: Schema.optionalKey(TransactionDateSchema),
  transactionDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ),
  ),
}).annotate({ description: 'Card transaction information.' })

export type CardTransactionSchema = Schema.Schema.Type<typeof CardTransactionSchema>

export const CardTransactionListSchema = Schema.Array(CardTransactionSchema).annotate({
  description: 'Array of transaction details.',
})

export type CardTransactionListSchema = Schema.Schema.Type<typeof CardTransactionListSchema>

export const CardAccountReportSchema = Schema.Struct({
  _links: LinksCardAccountReportSchema,
  booked: CardTransactionListSchema,
  pending: Schema.optionalKey(CardTransactionListSchema),
}).annotate({
  description:
    'JSON based card account report.\n\nThis card account report contains transactions resulting from the query parameters.\n',
})

export type CardAccountReportSchema = Schema.Schema.Type<typeof CardAccountReportSchema>

export const CardAccountsTransactionsResponse200Schema = Schema.Struct({
  _links: Schema.optionalKey(LinksDownloadSchema),
  balances: Schema.optionalKey(BalanceListSchema),
  cardAccount: Schema.optionalKey(AccountReference16CHSchema),
  cardTransactions: Schema.optionalKey(CardAccountReportSchema),
  debitAccounting: Schema.optionalKey(DebitAccountingSchema),
}).annotate({
  description:
    'Body of the JSON response for a successful read card account transaction list request.\nThis card account report contains transactions resulting from the query parameters.\n',
})

export type CardAccountsTransactionsResponse200Schema = Schema.Schema.Type<
  typeof CardAccountsTransactionsResponse200Schema
>

export const ChallengeDataSchema = Schema.Struct({
  additionalInformation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional explanation for the PSU to explain\ne.g. fallback mechanism for the chosen SCA method.\nThe TPP is obliged to show this to the PSU.\n',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A collection of strings as challenge data.',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PNG data (max. 512 kilobyte) to be displayed to the PSU,\nBase64 encoding, cp. [RFC4648].\nThis attribute is used only, when PHOTO_OTP or CHIP_OTP\nis the selected SCA method.\n',
    }),
  ),
  imageLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link where the ASPSP will provides the challenge image for the TPP.',
    }),
  ),
  otpFormat: Schema.optionalKey(
    Schema.Literals(['characters', 'integer']).annotate({
      description:
        'The format type of the OTP to be typed in. The admitted values are "characters" or "integer".',
    }),
  ),
  otpMaxLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximal length for the OTP to be typed in by the PSU.',
    }),
  ),
}).annotate({
  description:
    "It is contained in addition to the data element 'chosenScaMethod' if challenge data is needed for SCA.\nIn rare cases this attribute is also used in the context of the 'startAuthorisationWithPsuAuthentication' link.\n",
})

export type ChallengeDataSchema = Schema.Schema.Type<typeof ChallengeDataSchema>

export const ChosenScaMethodSchema = AuthenticationObjectSchema

export type ChosenScaMethodSchema = Schema.Schema.Type<typeof ChosenScaMethodSchema>

export const CombinedServiceIndicatorSchema = Schema.Boolean.annotate({
  description:
    'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
  jsonSchemaExamples: [false],
})

export type CombinedServiceIndicatorSchema = Schema.Schema.Type<
  typeof CombinedServiceIndicatorSchema
>

export const ConfirmationOfFundsSchema = Schema.Struct({
  account: AccountReference16CHSchema,
  cardNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        'Card Number of the card issued by the PIISP.\nShould be delivered if available.\n',
    }),
  ),
  instructedAmount: AmountSchema,
  payee: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({ description: 'Name payee.' }),
  ),
}).annotate({
  description:
    'JSON Request body for the "Confirmation of funds service".\n\n<table> \n<tr> \n  <td>cardNumber</td> \n  <td>String </td>\n  <td>Optional</td>\n  <td>Card Number of the card issued by the PIISP. Should be delivered if available.</td>\n</tr>\n<tr>\n  <td>account</td>\n  <td> Account Reference</td>\n  <td>Mandatory</td>\n  <td>PSU\'s account number.</td>\n</tr>\n<tr>\n  <td>payee</td>\n  <td>Max70Text</td>\n  <td>Optional</td>\n  <td>The merchant where the card is accepted as an information to the PSU.</td>\n</tr>\n<tr>\n  <td>instructedAmount</td>\n  <td>Amount</td>\n  <td>Mandatory</td>\n  <td>Transaction amount to be checked within the funds check mechanism.</td>\n</tr>\n</table>\n',
})

export type ConfirmationOfFundsSchema = Schema.Schema.Type<typeof ConfirmationOfFundsSchema>

export const ConsentIdSchema = Schema.String.annotate({
  description:
    'ID of the corresponding consent object as returned by an account information consent request.\n',
})

export type ConsentIdSchema = Schema.Schema.Type<typeof ConsentIdSchema>

export const ConsentIdListSchema = Schema.Array(ConsentIdSchema)
  .check(Schema.isMinLength(1))
  .annotate({ description: 'A list of consentIds.' })

export type ConsentIdListSchema = Schema.Schema.Type<typeof ConsentIdListSchema>

export const ConsentStatusSchema = Schema.Literals([
  'received',
  'rejected',
  'valid',
  'revokedByPsu',
  'expired',
  'terminatedByTpp',
  'partiallyAuthorised',
]).annotate({
  description:
    "This is the overall lifecycle status of the consent.\n\nValid values are:\n  - 'received': The consent data have been received and are technically correct.\n    The data is not authorised yet.\n  - 'rejected': The consent data have been rejected e.g. since no successful authorisation has taken place.\n  - 'valid': The consent is accepted and valid for GET account data calls and others as specified in the consent object.\n  - 'revokedByPsu': The consent has been revoked by the PSU towards the ASPSP.\n  - 'expired': The consent expired.\n  - 'terminatedByTpp': The corresponding TPP has terminated the consent by applying the DELETE method to the consent resource.\n  - 'partiallyAuthorised': The consent is due to a multi-level authorisation, some but not all mandated authorisations have been performed yet.\n\nThe ASPSP might add further codes. These codes then shall be contained in the ASPSP's documentation of the XS2A interface \nand has to be added to this API definition as well.\n",
})

export type ConsentStatusSchema = Schema.Schema.Type<typeof ConsentStatusSchema>

export const FrequencyPerDaySchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description:
    'This field indicates the requested maximum frequency for an access without PSU involvement per day.\nFor a one-off access, this attribute is set to "1".\n\nThe frequency needs to be greater equal to one.\n\nIf not otherwise agreed bilaterally between TPP and ASPSP, the frequency is less equal to 4.\n',
  jsonSchemaExamples: [4],
})

export type FrequencyPerDaySchema = Schema.Schema.Type<typeof FrequencyPerDaySchema>

export const LastActionDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'This date is containing the date of the last action on the consent object either through\nthe XS2A interface or the PSU/ASPSP interface having an impact on the status.\n',
  jsonSchemaExamples: ['2018-07-01'],
})

export type LastActionDateSchema = Schema.Schema.Type<typeof LastActionDateSchema>

export const RecurringIndicatorSchema = Schema.Boolean.annotate({
  description:
    '"true", if the consent is for recurring access to the account data.\n\n"false", if the consent is for one access to the account data.\n',
  jsonSchemaExamples: [false],
})

export type RecurringIndicatorSchema = Schema.Schema.Type<typeof RecurringIndicatorSchema>

export const ValidUntilSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'This parameter is defining a valid until date (including the mentioned date) for the requested consent. \nThe content is the local ASPSP date in ISO-Date format, e.g. 2017-10-30.\n\nFuture dates might get adjusted by ASPSP. \n\nIf a maximal available date is requested, a date in far future is to be used: "9999-12-31". \n\nIn both cases the consent object to be retrieved by the get consent request will contain the adjusted date.\n',
  jsonSchemaExamples: ['2020-12-31'],
})

export type ValidUntilSchema = Schema.Schema.Type<typeof ValidUntilSchema>

export const ConsentInformationResponse200JsonSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksGetConsentSchema),
  access: AccountAccessSchema,
  consentStatus: ConsentStatusSchema,
  frequencyPerDay: FrequencyPerDaySchema,
  lastActionDate: LastActionDateSchema,
  recurringIndicator: RecurringIndicatorSchema,
  validUntil: ValidUntilSchema,
}).annotate({ description: 'Body of the JSON response for a successfull get consent request.' })

export type ConsentInformationResponse200JsonSchema = Schema.Schema.Type<
  typeof ConsentInformationResponse200JsonSchema
>

export const ConsentStatusResponse200Schema = Schema.Struct({
  consentStatus: ConsentStatusSchema,
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
}).annotate({
  description: 'Body of the JSON response for a successful get status request for a consent.',
})

export type ConsentStatusResponse200Schema = Schema.Schema.Type<
  typeof ConsentStatusResponse200Schema
>

export const ConsentsSchema = Schema.Struct({
  access: AccountAccessSchema,
  combinedServiceIndicator: Schema.Boolean.annotate({
    description:
      'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
    jsonSchemaExamples: [false],
  }),
  frequencyPerDay: FrequencyPerDaySchema,
  recurringIndicator: RecurringIndicatorSchema,
  validUntil: ValidUntilSchema,
}).annotate({ description: 'Content of the body of a consent request.\n' })

export type ConsentsSchema = Schema.Schema.Type<typeof ConsentsSchema>

export const ScaMethodsSchema = Schema.Array(AuthenticationObjectSchema).annotate({
  description:
    "This data element might be contained, if SCA is required and if the PSU has a choice between different\nauthentication methods.\n\nDepending on the risk management of the ASPSP this choice might be offered before or after the PSU\nhas been identified with the first relevant factor, or if an access token is transported.\n\nIf this data element is contained, then there is also a hyperlink of type 'startAuthorisationWithAuthenticationMethodSelection'\ncontained in the response body.\n\nThese methods shall be presented towards the PSU for selection by the TPP.\n",
})

export type ScaMethodsSchema = Schema.Schema.Type<typeof ScaMethodsSchema>

export const ConsentsResponse201Schema = Schema.Struct({
  _links: LinksConsentsSchema,
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  consentId: ConsentIdSchema,
  consentStatus: ConsentStatusSchema,
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
}).annotate({ description: 'Body of the JSON response for a successful consent request.' })

export type ConsentsResponse201Schema = Schema.Schema.Type<typeof ConsentsResponse201Schema>

export const FundsAvailableSchema = Schema.Boolean.annotate({
  description:
    'Equals true if sufficient funds are available at the time of the request, false otherwise.\n\nThis datalemenet is allways contained in a confirmation of funds response.\n\nThis data element is contained in a payment status response, \nif supported by the ASPSP, if a funds check has been performed and \nif the transactionStatus is "ACTC", "ACWC" or "ACCP".\n',
})

export type FundsAvailableSchema = Schema.Schema.Type<typeof FundsAvailableSchema>

export const Mt940Schema = Schema.String.annotate({
  description: 'Data MT940 format in a text structure.\n',
})

export type Mt940Schema = Schema.Schema.Type<typeof Mt940Schema>

export const Mt942Schema = Schema.String.annotate({
  description: 'Data MT942 format in a text structure.\n',
})

export type Mt942Schema = Schema.Schema.Type<typeof Mt942Schema>

export const PanSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description: 'Primary Account Number according to ISO/IEC 7812.\n',
  jsonSchemaExamples: ['5409050000000000'],
})

export type PanSchema = Schema.Schema.Type<typeof PanSchema>

export const PaymentIdSchema = Schema.String.annotate({
  description: 'Resource identification of the generated payment initiation resource.',
  jsonSchemaExamples: ['1234-wertiq-983'],
})

export type PaymentIdSchema = Schema.Schema.Type<typeof PaymentIdSchema>

export const PaymentIdListSchema = Schema.Array(PaymentIdSchema)
  .check(Schema.isMinLength(1))
  .annotate({ description: 'A list of paymentIds.' })

export type PaymentIdListSchema = Schema.Schema.Type<typeof PaymentIdListSchema>

export const TppMessage2XXSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode2XXSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage2XXSchema = Schema.Schema.Type<typeof TppMessage2XXSchema>

export const TransactionFeeIndicatorSchema = Schema.Boolean.annotate({
  description:
    "If equals 'true', the transaction will involve specific transaction cost as shown by the ASPSP in\ntheir public price list or as agreed between ASPSP and PSU.\nIf equals 'false', the transaction will not involve additional specific transaction costs to the PSU unless the fee amount is given specifically in the data elements transactionFees and/or currencyConversionFees.\nIf this data element is not used, there is no information about transaction fees unless the fee amount is given explicitly in the data element transactionFees and/or currencyConversionFees.\n",
})

export type TransactionFeeIndicatorSchema = Schema.Schema.Type<typeof TransactionFeeIndicatorSchema>

export const PaymentInitationRequestResponse201Schema = Schema.Struct({
  _links: LinksPaymentInitiationSchema,
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  currencyConversionFee: Schema.optionalKey(AmountSchema),
  estimatedInterbankSettlementAmount: Schema.optionalKey(AmountSchema),
  estimatedTotalAmount: Schema.optionalKey(AmountSchema),
  paymentId: PaymentIdSchema,
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage2XXSchema)),
  transactionFeeIndicator: Schema.optionalKey(TransactionFeeIndicatorSchema),
  transactionFees: Schema.optionalKey(AmountSchema),
  transactionStatus: TransactionStatusSchema,
}).annotate({ description: 'Body of the response for a successful payment initiation request.' })

export type PaymentInitationRequestResponse201Schema = Schema.Schema.Type<
  typeof PaymentInitationRequestResponse201Schema
>

export const PaymentInitiationCancelResponse202Schema = Schema.Struct({
  _links: Schema.optionalKey(LinksPaymentInitiationCancelSchema),
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  transactionStatus: TransactionStatusSchema,
}).annotate({ description: 'Body of the response for a successful cancel payment request.' })

export type PaymentInitiationCancelResponse202Schema = Schema.Schema.Type<
  typeof PaymentInitiationCancelResponse202Schema
>

export const PaymentInitiationCrossBorderPain001Schema = Schema.String.annotate({
  description:
    'A pain.001 structure corresponding to the cross-border schema.\n\nFor cross-border payments only community wide pain.001 schemes do exist.\n',
})

export type PaymentInitiationCrossBorderPain001Schema = Schema.Schema.Type<
  typeof PaymentInitiationCrossBorderPain001Schema
>

export const PaymentInitiationSctInstPain001Schema = Schema.String.annotate({
  description: 'A pain.001 structure corresponding to the SCT INST schema.\n',
})

export type PaymentInitiationSctInstPain001Schema = Schema.Schema.Type<
  typeof PaymentInitiationSctInstPain001Schema
>

export const PaymentInitiationSctPain001Schema = Schema.String.annotate({
  description:
    'A pain.001 structure corresponding to the SCT schema\n\nurn:iso:std:iso:20022:tech:xsd:pain.001.001.03\n',
  jsonSchemaExamples: [
    '<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.03"> <CstmrCdtTrfInitn> <GrpHdr> <MsgId>MIPI-123456789RI-123456789</MsgId> <CreDtTm>2017-02-14T20:23:34.000Z</CreDtTm> <NbOfTxs>1</NbOfTxs> <CtrlSum>123</CtrlSum> <InitgPty> <Nm>PaymentInitiator</Nm> <Id><OrgId><Othr><Id>DE10000000012</Id> <SchmeNm><Prptry>PISP</Prptry></SchmeNm></Othr></OrgId></Id> </InitgPty> </GrpHdr> <PmtInf> <PmtInfId>BIPI-123456789RI-123456789</PmtInfId> <PmtMtd>TRF</PmtMtd> <NbOfTxs>1</NbOfTxs> <CtrlSum>123</CtrlSum> <PmtTpInf><SvcLvl><Cd>SEPA</Cd></SvcLvl></PmtTpInf> <ReqdExctnDt>2017-02-15</ReqdExctnDt> <Dbtr><Nm>PSU Name</Nm></Dbtr> <DbtrAcct><Id><IBAN>DE87200500001234567890</IBAN></Id></DbtrAcct> <ChrgBr>SLEV</ChrgBr> <CdtTrfTxInf> <PmtId><EndToEndId>RI-123456789</EndToEndId></PmtId> <Amt><InstdAmt Ccy="EUR">123</InstdAmt></Amt> <Cdtr><Nm>Merchant123</Nm></Cdtr> <CdtrAcct><Id><IBAN> DE23100120020123456789</IBAN></Id></CdtrAcct> <RmtInf><Ustrd>Ref Number Merchant-123456</Ustrd></RmtInf> </CdtTrfTxInf> </PmtInf> </CstmrCdtTrfInitn> </Document>',
  ],
})

export type PaymentInitiationSctPain001Schema = Schema.Schema.Type<
  typeof PaymentInitiationSctPain001Schema
>

export const PaymentInitiationStatusResponse200JsonSchema = Schema.Struct({
  fundsAvailable: Schema.optionalKey(FundsAvailableSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  transactionStatus: TransactionStatusSchema,
}).annotate({
  description:
    'Body of the response for a successful payment initiation status request in case of an JSON based endpoint.',
})

export type PaymentInitiationStatusResponse200JsonSchema = Schema.Schema.Type<
  typeof PaymentInitiationStatusResponse200JsonSchema
>

export const PaymentInitiationStatusResponse200XmlSchema = Schema.String.annotate({
  description:
    'Body of the response for a successful payment initiation status request in case of an XML based endpoint.\n\nThe status is returned as a pain.002 structure.\n\nurn:iso:std:iso:20022:tech:xsd:pain.002.001.03\n\nThe chosen XML schema of the status request is following the XML schema definitions of the original pain.001 schema.\n',
})

export type PaymentInitiationStatusResponse200XmlSchema = Schema.Schema.Type<
  typeof PaymentInitiationStatusResponse200XmlSchema
>

export const PaymentInitiationSwissSixPain001Schema = Schema.String.annotate({
  description: 'A pain.001 structure corresponding to the swiss schema pain.001.001.03.ch.02.xsd\n',
})

export type PaymentInitiationSwissSixPain001Schema = Schema.Schema.Type<
  typeof PaymentInitiationSwissSixPain001Schema
>

export const PaymentInitiationTarget2Pain001Schema = Schema.String.annotate({
  description:
    'A pain.001 structure corresponding to the target-2 schema.\n\nFor TARGET-2 payments only community wide pain.001 schemes do exist.\n',
})

export type PaymentInitiationTarget2Pain001Schema = Schema.Schema.Type<
  typeof PaymentInitiationTarget2Pain001Schema
>

export const PaymentInitiationWithStatusResponseSchema = Schema.Struct({
  creditorAccount: AccountReference16CHSchema,
  creditorAddress: Schema.optionalKey(AddressSchema),
  creditorAgent: Schema.optionalKey(CreditorAgent7CHSchema),
  creditorName: CreditorNameSchema,
  debtorAccount: AccountReference16CHSchema,
  endToEndIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  instructedAmount: AmountSchema,
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  remittanceInformationUnstructuredArray: Schema.optionalKey(
    RemittanceInformationUnstructuredArraySchema,
  ),
  requestedExecutionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  requestedExecutionTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  transactionStatus: Schema.optionalKey(TransactionStatusSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
}).annotate({
  description:
    'Generic JSON response body consistion of the corresponding payment initation JSON body together with an optional transaction status field.\n',
})

export type PaymentInitiationWithStatusResponseSchema = Schema.Schema.Type<
  typeof PaymentInitiationWithStatusResponseSchema
>

export const PaymentInitiationJsonSchema = Schema.Struct({
  chargeBearer: Schema.optionalKey(ChargeBearerSchema),
  creditorAccount: AccountReference16CHSchema,
  creditorAddress: Schema.optionalKey(AddressSchema),
  creditorAgent: Schema.optionalKey(CreditorAgent7CHSchema),
  creditorAgentName: Schema.optionalKey(CreditorAgentNameSchema),
  creditorId: Schema.optionalKey(CreditorIdSchema),
  creditorName: CreditorNameSchema,
  creditorNameAndAddress: Schema.optionalKey(CreditorNameAndAddressSchema),
  debtorAccount: AccountReference16CHSchema,
  debtorAgent: Schema.optionalKey(DebtorAgent7CHSchema),
  debtorId: Schema.optionalKey(DebtorIdSchema),
  debtorName: DebtorNameSchema,
  endToEndIdentification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ),
  equivalentAmount: Schema.optionalKey(AmountSchema),
  exchangeRateInformation: Schema.optionalKey(ExchangeRateInformation1Schema),
  instructedAmount: Schema.optionalKey(AmountSchema),
  intermediaryAgent: Schema.optionalKey(BicfiSchema),
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  requestedExecutionDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  serviceLevel: Schema.optionalKey(ExternalServiceLevel1CodeSchema),
  transactionCurrency: Schema.optionalKey(CurrencyCodeSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
}).annotate({
  description:
    'Generic Body for a payment initation via JSON.\n\nThis generic JSON body can be used to represent valid payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) transactionCurrency is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
})

export type PaymentInitiationJsonSchema = Schema.Schema.Type<typeof PaymentInitiationJsonSchema>

export const PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema = Schema.Struct({
  dayOfExecution: Schema.optionalKey(DayOfExecutionSchema),
  endDate: Schema.optionalKey(EndDateSchema),
  executionRule: Schema.optionalKey(ExecutionRuleSchema),
  frequency: FrequencyCodeSchema,
  startDate: StartDateSchema,
}).annotate({
  description:
    'The body part 2 of a periodic payment initation request containes the execution related informations\nof the periodic payment.\n',
})

export type PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema = Schema.Schema.Type<
  typeof PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema
>

export const PeriodicPaymentInitiationMultipartBodySchema = Schema.Struct({
  json_standingorderType: Schema.optionalKey(
    PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema,
  ),
  xml_sct: Schema.optionalKey(
    Schema.Union([
      PaymentInitiationSctPain001Schema,
      PaymentInitiationSctInstPain001Schema,
      PaymentInitiationTarget2Pain001Schema,
      PaymentInitiationCrossBorderPain001Schema,
      PaymentInitiationSwissSixPain001Schema,
    ]),
  ),
}).annotate({
  description:
    'The multipart message definition for the initiation of a periodic payment initiation \nwhere the information of the payment is contained in a pain.001 message (Part 1) and \nthe additional informations related to the periodic payment is an additional JSON message (Part 2).\n',
})

export type PeriodicPaymentInitiationMultipartBodySchema = Schema.Schema.Type<
  typeof PeriodicPaymentInitiationMultipartBodySchema
>

export const PeriodicPaymentInitiationWithStatusResponseSchema = Schema.Struct({
  creditorAccount: AccountReference16CHSchema,
  creditorAddress: Schema.optionalKey(AddressSchema),
  creditorAgent: Schema.optionalKey(CreditorAgent7CHSchema),
  creditorName: CreditorNameSchema,
  dayOfExecution: Schema.optionalKey(DayOfExecutionSchema),
  debtorAccount: AccountReference16CHSchema,
  endDate: Schema.optionalKey(EndDateSchema),
  endToEndIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  executionRule: Schema.optionalKey(ExecutionRuleSchema),
  frequency: FrequencyCodeSchema,
  instructedAmount: AmountSchema,
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  remittanceInformationUnstructuredArray: Schema.optionalKey(
    RemittanceInformationUnstructuredArraySchema,
  ),
  requestedExecutionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  requestedExecutionTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  startDate: StartDateSchema,
  transactionStatus: Schema.optionalKey(TransactionStatusSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
}).annotate({
  description:
    'Generic JSON response body consistion of the corresponding periodic payment initation JSON body together with an optional transaction status field.\n',
})

export type PeriodicPaymentInitiationWithStatusResponseSchema = Schema.Schema.Type<
  typeof PeriodicPaymentInitiationWithStatusResponseSchema
>

export const PeriodicPaymentInitiationJsonSchema = Schema.Struct({
  chargeBearer: Schema.optionalKey(ChargeBearerSchema),
  creditorAccount: AccountReference16CHSchema,
  creditorAddress: Schema.optionalKey(AddressSchema),
  creditorAgent: Schema.optionalKey(CreditorAgent7CHSchema),
  creditorAgentName: Schema.optionalKey(CreditorAgentNameSchema),
  creditorId: Schema.optionalKey(CreditorIdSchema),
  creditorName: CreditorNameSchema,
  creditorNameAndAddress: Schema.optionalKey(CreditorNameAndAddressSchema),
  dayOfExecution: Schema.optionalKey(DayOfExecutionSchema),
  debtorAccount: AccountReference16CHSchema,
  debtorAgent: Schema.optionalKey(DebtorAgent7CHSchema),
  debtorId: Schema.optionalKey(DebtorIdSchema),
  debtorName: DebtorNameSchema,
  endDate: Schema.optionalKey(EndDateSchema),
  endToEndIdentification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ),
  equivalentAmount: Schema.optionalKey(AmountSchema),
  exchangeRateInformation: Schema.optionalKey(ExchangeRateInformation1Schema),
  executionRule: Schema.optionalKey(ExecutionRuleSchema),
  frequency: FrequencyCodeSchema,
  instructedAmount: Schema.optionalKey(AmountSchema),
  intermediaryAgent: Schema.optionalKey(BicfiSchema),
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  serviceLevel: Schema.optionalKey(ExternalServiceLevel1CodeSchema),
  startDate: StartDateSchema,
  transactionCurrency: Schema.optionalKey(CurrencyCodeSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
}).annotate({
  description:
    'Generic Body for a periodic payment initation via JSON.\n\nThis generic JSON body can be used to represent valid periodic payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n<tr><td>startDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>endDate</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>executionRule</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>frequency</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>dayOfExecution</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
})

export type PeriodicPaymentInitiationJsonSchema = Schema.Schema.Type<
  typeof PeriodicPaymentInitiationJsonSchema
>

export const PsuDataSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalEncryptedPassword: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional encrypted password.' }),
    ),
    additionalPassword: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional password in plaintext.' }),
    ),
    encryptedPassword: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encrypted password.' }),
    ),
    password: Schema.optionalKey(Schema.String.annotate({ description: 'Password.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ description: 'PSU Data for Update PSU authentication.' })

export type PsuDataSchema = Schema.Schema.Type<typeof PsuDataSchema>

export const ReadAccountBalanceResponse200Schema = Schema.Struct({
  account: Schema.optionalKey(AccountReference16CHSchema),
  balances: BalanceListSchema,
}).annotate({
  description: 'Body of the response for a successful read balance for an account request.',
})

export type ReadAccountBalanceResponse200Schema = Schema.Schema.Type<
  typeof ReadAccountBalanceResponse200Schema
>

export const ReadCardAccountBalanceResponse200Schema = Schema.Struct({
  balances: BalanceListSchema,
  cardAccount: Schema.optionalKey(AccountReference16CHSchema),
  debitAccounting: Schema.optionalKey(DebitAccountingSchema),
}).annotate({
  description: 'Body of the response for a successful read balance for a card account request.',
})

export type ReadCardAccountBalanceResponse200Schema = Schema.Schema.Type<
  typeof ReadCardAccountBalanceResponse200Schema
>

export const ScaAuthenticationDataSchema = Schema.String.annotate({
  description:
    'SCA authentication data, depending on the chosen authentication method.\nIf the data is binary, then it is base64 encoded.\n',
})

export type ScaAuthenticationDataSchema = Schema.Schema.Type<typeof ScaAuthenticationDataSchema>

export const ScaStatusSchema = Schema.Literals([
  'received',
  'psuIdentified',
  'psuAuthenticated',
  'scaMethodSelected',
  'started',
  'unconfirmed',
  'finalised',
  'failed',
  'exempted',
]).annotate({
  description:
    "This data element is containing information about the status of the SCA method applied.\n\nThe following codes are defined for this data type.\n\n  * 'received':\n    An authorisation or cancellation-authorisation resource has been created successfully.\n  * 'psuIdentified':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified.\n  * 'psuAuthenticated':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified and authenticated e.g. by a password or by an access token.\n  * 'scaMethodSelected':\n    The PSU/TPP has selected the related SCA routine.\n    If the SCA method is chosen implicitly since only one SCA method is available,\n    then this is the first status to be reported instead of 'received'.\n  * 'unconfirmed':\n    SCA is technically successfully finalised by the PSU, but the authorisation resource needs a confirmation command by the TPP yet. \n  * 'started':\n    The addressed SCA routine has been started.\n  * 'finalised':\n    The SCA routine has been finalised successfully (including a potential confirmation command). \n    This is a final status of the authorisation resource.\n  * 'failed':\n    The SCA routine failed.\n    This is a final status of the authorisation resource.\n  * 'exempted':\n    SCA was exempted for the related transaction, the related authorisation is successful.\n    This is a final status of the authorisation resource.\n",
  jsonSchemaExamples: ['psuAuthenticated'],
})

export type ScaStatusSchema = Schema.Schema.Type<typeof ScaStatusSchema>

export const TrustedBeneficiaryFlagSchema = Schema.Boolean.annotate({
  description:
    'Additional Service: Trusted Benificiaries\nWithin this data element, the ASPSP might optionally communicate towards the TPP whether the creditor was part of the related trusted beneficiary list. \nThis attribute is only contained in case of a final scaStatus.\n',
  jsonSchemaExamples: [false],
})

export type TrustedBeneficiaryFlagSchema = Schema.Schema.Type<typeof TrustedBeneficiaryFlagSchema>

export const ScaStatusResponseSchema = Schema.Struct({
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaStatus: ScaStatusSchema,
  trustedBeneficiaryFlag: Schema.optionalKey(TrustedBeneficiaryFlagSchema),
}).annotate({ description: 'Body of the JSON response with SCA Status.' })

export type ScaStatusResponseSchema = Schema.Schema.Type<typeof ScaStatusResponseSchema>

export const SelectPsuAuthenticationMethodSchema = Schema.Struct({
  authenticationMethodId: AuthenticationMethodIdSchema,
}).annotate({ description: 'Content of the body of a Select PSU authentication method request\n' })

export type SelectPsuAuthenticationMethodSchema = Schema.Schema.Type<
  typeof SelectPsuAuthenticationMethodSchema
>

export const SelectPsuAuthenticationMethodResponseSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksSelectPsuAuthenticationMethodSchema),
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  currencyConversionFees: Schema.optionalKey(AmountSchema),
  estimatedInterbankSettlementAmount: Schema.optionalKey(AmountSchema),
  estimatedTotalAmount: Schema.optionalKey(AmountSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaStatus: ScaStatusSchema,
  transactionFees: Schema.optionalKey(AmountSchema),
}).annotate({
  description:
    'Body of the JSON response for a successful select PSU authentication method request.',
})

export type SelectPsuAuthenticationMethodResponseSchema = Schema.Schema.Type<
  typeof SelectPsuAuthenticationMethodResponseSchema
>

export const SigningBasketSchema = Schema.Struct({
  consentIds: Schema.optionalKey(ConsentIdListSchema),
  paymentIds: Schema.optionalKey(PaymentIdListSchema),
}).annotate({
  description:
    'JSON Body of a establish signing basket request.\nThe body shall contain at least one entry.\n',
})

export type SigningBasketSchema = Schema.Schema.Type<typeof SigningBasketSchema>

export const TransactionStatusSBSSchema = Schema.Literals([
  'ACSC',
  'ACTC',
  'PATC',
  'RCVD',
  'RJCT',
  'CANC',
]).annotate({
  description:
    "The transaction status is filled with codes of the ISO 20022 data table.\nOnly the codes RCVD, PATC, ACTC, ACWC and RJCT are used:\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n",
  jsonSchemaExamples: ['RCVD'],
})

export type TransactionStatusSBSSchema = Schema.Schema.Type<typeof TransactionStatusSBSSchema>

export const SigningBasketResponse200Schema = Schema.Struct({
  _links: Schema.optionalKey(LinksSigningBasketSchema),
  consents: Schema.optionalKey(ConsentIdListSchema),
  payments: Schema.optionalKey(PaymentIdListSchema),
  transactionStatus: TransactionStatusSBSSchema,
}).annotate({
  description:
    "Body of the JSON response for a successful get signing basket request.\n\n  * 'payments': payment initiations which shall be authorised through this signing basket.\n  * 'consents': consent objects which shall be authorised through this signing basket.\n  * 'transactionStatus': Only the codes RCVD, ACTC, RJCT are used.\n  * '_links': The ASPSP might integrate hyperlinks to indicate next (authorisation) steps to be taken.\n",
})

export type SigningBasketResponse200Schema = Schema.Schema.Type<
  typeof SigningBasketResponse200Schema
>

export const SigningBasketResponse201Schema = Schema.Struct({
  _links: LinksSigningBasketSchema,
  basketId: BasketIdSchema,
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage2XXSchema)),
  transactionStatus: TransactionStatusSBSSchema,
}).annotate({
  description: 'Body of the JSON response for a successful create signing basket request.',
})

export type SigningBasketResponse201Schema = Schema.Schema.Type<
  typeof SigningBasketResponse201Schema
>

export const SigningBasketStatusResponse200Schema = Schema.Struct({
  transactionStatus: TransactionStatusSBSSchema,
})

export type SigningBasketStatusResponse200Schema = Schema.Schema.Type<
  typeof SigningBasketStatusResponse200Schema
>

export const StartScaprocessResponseSchema = Schema.Struct({
  _links: LinksStartScaProcessSchema,
  authorisationId: AuthorisationIdSchema,
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  scaStatus: ScaStatusSchema,
}).annotate({ description: 'Body of the JSON response for a Start SCA authorisation request.' })

export type StartScaprocessResponseSchema = Schema.Schema.Type<typeof StartScaprocessResponseSchema>

export const TransactionAuthorisationSchema = Schema.Struct({
  scaAuthenticationData: ScaAuthenticationDataSchema,
}).annotate({ description: 'Content of the body of a transaction authorisation request\n' })

export type TransactionAuthorisationSchema = Schema.Schema.Type<
  typeof TransactionAuthorisationSchema
>

export const TransactionDetailsBodySchema = Schema.Struct({
  transactionDetails: TransactionsSchema,
}).annotate({ description: 'Transaction details.' })

export type TransactionDetailsBodySchema = Schema.Schema.Type<typeof TransactionDetailsBodySchema>

export const TransactionsResponse200JsonSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksDownloadSchema),
  account: Schema.optionalKey(AccountReference16CHSchema),
  balances: Schema.optionalKey(BalanceListSchema),
  transactions: Schema.optionalKey(AccountReportSchema),
}).annotate({
  description:
    'Body of the JSON response for a successful read transaction list request.\nThis account report contains transactions resulting from the query parameters.\n',
})

export type TransactionsResponse200JsonSchema = Schema.Schema.Type<
  typeof TransactionsResponse200JsonSchema
>

export const UpdatePsuAuthenticationSchema = Schema.Struct({ psuData: PsuDataSchema }).annotate({
  description:
    'Content of the body of a Update PSU authentication request\n\nPassword subfield is used.\n',
})

export type UpdatePsuAuthenticationSchema = Schema.Schema.Type<typeof UpdatePsuAuthenticationSchema>

export const UpdatePsuAuthenticationResponseSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksUpdatePsuAuthenticationSchema),
  authorisationId: Schema.optionalKey(AuthorisationIdSchema),
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  currencyConversionFees: Schema.optionalKey(AmountSchema),
  estimatedInterbankSettlementAmount: Schema.optionalKey(AmountSchema),
  estimatedTotalAmount: Schema.optionalKey(AmountSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  scaStatus: ScaStatusSchema,
  transactionFees: Schema.optionalKey(AmountSchema),
}).annotate({
  description: 'Body of the JSON response for a successful update PSU authentication request.',
})

export type UpdatePsuAuthenticationResponseSchema = Schema.Schema.Type<
  typeof UpdatePsuAuthenticationResponseSchema
>

export const UpdatePsuIdenticationResponseSchema = Schema.Struct({
  _links: LinksUpdatePsuIdentificationSchema,
  currencyConversionFees: Schema.optionalKey(AmountSchema),
  estimatedInterbankSettlementAmount: Schema.optionalKey(AmountSchema),
  estimatedTotalAmount: Schema.optionalKey(AmountSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  scaStatus: ScaStatusSchema,
  transactionFees: Schema.optionalKey(AmountSchema),
}).annotate({
  description: 'Body of the JSON response for a successful update PSU identification request.',
})

export type UpdatePsuIdenticationResponseSchema = Schema.Schema.Type<
  typeof UpdatePsuIdenticationResponseSchema
>

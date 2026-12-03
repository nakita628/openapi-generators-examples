import * as z from 'zod'

export const CashAccountTypeSchema = z
  .string()
  .meta({ description: 'ExternalCashAccountType1Code from ISO 20022.\n' })

export type CashAccountTypeSchema = z.infer<typeof CashAccountTypeSchema>

export const CurrencyCodeSchema = z
  .string()
  .regex(/[A-Z]{3}/)
  .meta({ description: 'ISO 4217 Alpha 3 currency code.\n', examples: ['EUR'] })

export type CurrencyCodeSchema = z.infer<typeof CurrencyCodeSchema>

export const IbanSchema = z
  .string()
  .regex(/[A-Z]{2,2}[0-9]{2,2}[a-zA-Z0-9]{1,30}/)
  .meta({ description: 'IBAN of an account.', examples: ['FR7612345987650123456789014'] })

export type IbanSchema = z.infer<typeof IbanSchema>

export const OtherAccountIdentification1CHSchema = z
  .string()
  .max(34)
  .meta({
    description:
      'Other payment account Identifier.\nadapted from ISO pain.001.001.03.ch.02 GenericAccountIdentification1-CH\n',
    examples: ['90-100100-0'],
  })

export type OtherAccountIdentification1CHSchema = z.infer<
  typeof OtherAccountIdentification1CHSchema
>

export const AccountReference16CHSchema = z
  .object({
    cashAccountType: CashAccountTypeSchema.exactOptional(),
    currency: CurrencyCodeSchema.exactOptional(),
    iban: IbanSchema.exactOptional(),
    otherAccountIdentification: OtherAccountIdentification1CHSchema.exactOptional(),
  })
  .meta({
    description:
      'Reference to an account by either\n  * IBAN, of a payment accounts, or\n  * otherAccountIdentification, for payment accounts if there is no IBAN\nadapted from ISO pain.001.001.03.ch.02 CashAccount16-CH_IdTpCcy\n',
  })

export type AccountReference16CHSchema = z.infer<typeof AccountReference16CHSchema>

export const BicfiSchema = z
  .string()
  .regex(/[A-Z]{6,6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3,3}){0,1}/)
  .meta({ description: 'BICFI\n', examples: ['AAAADEBBXXX'] })

export type BicfiSchema = z.infer<typeof BicfiSchema>

export const CreditorIdSchema = z
  .string()
  .max(35)
  .meta({
    description: 'Identification of Creditors, e.g. a SEPA Creditor ID.',
    examples: ['Creditor Id 5678'],
  })

export type CreditorIdSchema = z.infer<typeof CreditorIdSchema>

export const CreditorNameSchema = z
  .string()
  .max(70)
  .meta({ description: 'Creditor name.', examples: ['Creditor Name'] })

export type CreditorNameSchema = z.infer<typeof CreditorNameSchema>

export const ReportExchangeRateSchema = z
  .object({
    contractIdentification: z.string().exactOptional(),
    exchangeRate: z.string(),
    quotationDate: z.iso.date(),
    sourceCurrency: CurrencyCodeSchema,
    targetCurrency: CurrencyCodeSchema,
    unitCurrency: z.string(),
  })
  .meta({ description: 'Exchange Rate.' })

export type ReportExchangeRateSchema = z.infer<typeof ReportExchangeRateSchema>

export const ReportExchangeRateListSchema = z
  .array(ReportExchangeRateSchema)
  .meta({ description: 'Array of exchange rates.' })

export type ReportExchangeRateListSchema = z.infer<typeof ReportExchangeRateListSchema>

export const DebtorNameSchema = z
  .string()
  .max(70)
  .meta({ description: 'Debtor name.', examples: ['Debtor Name'] })

export type DebtorNameSchema = z.infer<typeof DebtorNameSchema>

export const PurposeCodeSchema = z
  .enum(['SALA', 'PENS'])
  .meta({
    description:
      'ExternalPurpose1Code from ISO 20022.\n\nValues from ISO 20022 External Code List ExternalCodeSets_1Q2018 June 2018.\n',
  })

export type PurposeCodeSchema = z.infer<typeof PurposeCodeSchema>

export const RemittanceInformationStructuredSchema = z
  .object({
    SCORorQRRorIPI: z
      .enum(['SCOR', 'QRR', 'IPI'])
      .meta({ examples: ['SCOR'] })
      .exactOptional(),
    additionalRemittanceInformation: z.string().max(140).exactOptional(),
    reference: z
      .string()
      .max(35)
      .meta({ examples: ['15 00011 23456 78901 23456 78901'] }),
    referenceIssuer: z.string().max(35).exactOptional(),
    referenceType: z.string().max(35).exactOptional(),
  })
  .meta({ description: 'Structured remittance information.\n' })

export type RemittanceInformationStructuredSchema = z.infer<
  typeof RemittanceInformationStructuredSchema
>

export const RemittanceInformationStructuredArraySchema = z
  .array(RemittanceInformationStructuredSchema)
  .meta({ description: 'Array of structured remittance information.\n' })

export type RemittanceInformationStructuredArraySchema = z.infer<
  typeof RemittanceInformationStructuredArraySchema
>

export const RemittanceInformationUnstructuredSchema = z
  .string()
  .max(140)
  .meta({
    description: 'Unstructured remittance information.\n',
    examples: ['Ref Number Merchant'],
  })

export type RemittanceInformationUnstructuredSchema = z.infer<
  typeof RemittanceInformationUnstructuredSchema
>

export const RemittanceInformationUnstructuredArraySchema = z
  .array(RemittanceInformationUnstructuredSchema)
  .meta({
    description: 'Array of unstructured remittance information.\n',
    examples: [['Ref Number Merchant', 'Some Other Text']],
  })

export type RemittanceInformationUnstructuredArraySchema = z.infer<
  typeof RemittanceInformationUnstructuredArraySchema
>

export const AmountValueSchema = z
  .string()
  .regex(/-?[0-9]{1,14}(\.[0-9]{1,3})?/)
  .meta({
    description:
      'The amount given with fractional digits, where fractions must be compliant to the currency definition.\nUp to 14 significant figures. Negative amounts are signed by minus.\nThe decimal separator is a dot.\n\n**Example:**\nValid representations for EUR with up to two decimals are:\n\n  * 1056\n  * 5768.2\n  * -1.50\n  * 5877.78\n',
    examples: ['5877.78'],
  })

export type AmountValueSchema = z.infer<typeof AmountValueSchema>

export const AmountSchema = z
  .object({ amount: AmountValueSchema, currency: CurrencyCodeSchema })
  .meta({ examples: [{ amount: '123', currency: 'EUR' }] })

export type AmountSchema = z.infer<typeof AmountSchema>

export const UltimateCreditorSchema = z
  .string()
  .max(70)
  .meta({ description: 'Ultimate creditor.', examples: ['Ultimate Creditor'] })

export type UltimateCreditorSchema = z.infer<typeof UltimateCreditorSchema>

export const UltimateDebtorSchema = z
  .string()
  .max(70)
  .meta({ description: 'Ultimate debtor.', examples: ['Ultimate Debtor'] })

export type UltimateDebtorSchema = z.infer<typeof UltimateDebtorSchema>

export const EntryDetailsElementSchema = z.object({
  checkId: z.string().max(35).meta({ description: 'Identification of a Cheque.' }).exactOptional(),
  creditorAccount: AccountReference16CHSchema.exactOptional(),
  creditorAgent: BicfiSchema.exactOptional(),
  creditorId: CreditorIdSchema.exactOptional(),
  creditorName: CreditorNameSchema.exactOptional(),
  currencyExchange: ReportExchangeRateListSchema.exactOptional(),
  debtorAccount: AccountReference16CHSchema.exactOptional(),
  debtorAgent: BicfiSchema.exactOptional(),
  debtorName: DebtorNameSchema.exactOptional(),
  endToEndId: z
    .string()
    .max(35)
    .meta({ description: 'Unique end to end identity.' })
    .exactOptional(),
  mandateId: z
    .string()
    .max(35)
    .meta({ description: 'Identification of Mandates, e.g. a SEPA Mandate ID.' })
    .exactOptional(),
  purposeCode: PurposeCodeSchema.exactOptional(),
  remittanceInformationStructured: RemittanceInformationStructuredSchema.exactOptional(),
  remittanceInformationStructuredArray: RemittanceInformationStructuredArraySchema.exactOptional(),
  remittanceInformationUnstructured: RemittanceInformationUnstructuredSchema.exactOptional(),
  remittanceInformationUnstructuredArray:
    RemittanceInformationUnstructuredArraySchema.exactOptional(),
  transactionAmount: AmountSchema,
  ultimateCreditor: UltimateCreditorSchema.exactOptional(),
  ultimateDebtor: UltimateDebtorSchema.exactOptional(),
})

export type EntryDetailsElementSchema = z.infer<typeof EntryDetailsElementSchema>

export const HrefEntrySchema = z
  .string()
  .meta({
    description: 'Link to a resource.',
    examples: ['/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983'],
  })

export type HrefEntrySchema = z.infer<typeof HrefEntrySchema>

export const HrefTypeSchema = z
  .object({ href: HrefEntrySchema.exactOptional() })
  .meta({ description: 'Link to a resource.' })

export type HrefTypeSchema = z.infer<typeof HrefTypeSchema>

export const LinksAllSchema = z
  .looseObject({
    account: HrefTypeSchema.exactOptional(),
    authoriseTransaction: HrefTypeSchema.exactOptional(),
    balances: HrefTypeSchema.exactOptional(),
    cardAccount: HrefTypeSchema.exactOptional(),
    cardTransactions: HrefTypeSchema.exactOptional(),
    confirmation: HrefTypeSchema.exactOptional(),
    download: HrefTypeSchema.exactOptional(),
    first: HrefTypeSchema.exactOptional(),
    last: HrefTypeSchema.exactOptional(),
    next: HrefTypeSchema.exactOptional(),
    previous: HrefTypeSchema.exactOptional(),
    scaOAuth: HrefTypeSchema.exactOptional(),
    scaRedirect: HrefTypeSchema.exactOptional(),
    scaStatus: HrefTypeSchema.exactOptional(),
    selectAuthenticationMethod: HrefTypeSchema.exactOptional(),
    self: HrefTypeSchema.exactOptional(),
    startAuthorisation: HrefTypeSchema.exactOptional(),
    startAuthorisationWithAuthenticationMethodSelection: HrefTypeSchema.exactOptional(),
    startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithProprietaryData: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuIdentification: HrefTypeSchema.exactOptional(),
    startAuthorisationWithTransactionAuthorisation: HrefTypeSchema.exactOptional(),
    status: HrefTypeSchema.exactOptional(),
    transactionDetails: HrefTypeSchema.exactOptional(),
    transactions: HrefTypeSchema.exactOptional(),
    updateAdditionalEncryptedPsuAuthentication: HrefTypeSchema.exactOptional(),
    updateAdditionalPsuAuthentication: HrefTypeSchema.exactOptional(),
    updateEncryptedPsuAuthentication: HrefTypeSchema.exactOptional(),
    updateProprietaryData: HrefTypeSchema.exactOptional(),
    updatePsuAuthentication: HrefTypeSchema.exactOptional(),
    updatePsuIdentification: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        ].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({ description: 'A _link object with all availabel link types.\n' })

export type LinksAllSchema = z.infer<typeof LinksAllSchema>

export const MessageCode400AISSchema = z
  .enum([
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
  ])
  .meta({ description: 'Message codes defined for AIS for HTTP Error code 400 (BAD_REQUEST).' })

export type MessageCode400AISSchema = z.infer<typeof MessageCode400AISSchema>

export const TppErrorDetailSchema = z
  .string()
  .max(500)
  .meta({
    description:
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
  })

export type TppErrorDetailSchema = z.infer<typeof TppErrorDetailSchema>

export const TppErrorTitleSchema = z
  .string()
  .max(70)
  .meta({
    description:
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
  })

export type TppErrorTitleSchema = z.infer<typeof TppErrorTitleSchema>

export const Error400AISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode400AISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode400AISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for AIS.\n',
  })

export type Error400AISSchema = z.infer<typeof Error400AISSchema>

export const TppMessageCategorySchema = z
  .enum(['ERROR', 'WARNING'])
  .meta({ description: 'Category of the TPP message category.' })

export type TppMessageCategorySchema = z.infer<typeof TppMessageCategorySchema>

export const TppMessageTextSchema = z
  .string()
  .max(500)
  .meta({ description: 'Additional explaining text to the TPP.' })

export type TppMessageTextSchema = z.infer<typeof TppMessageTextSchema>

export const TppMessage400AISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode400AISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage400AISSchema = z.infer<typeof TppMessage400AISSchema>

export const Error400NGAISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage400AISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  })

export type Error400NGAISSchema = z.infer<typeof Error400NGAISSchema>

export const MessageCode400PIISSchema = z
  .enum([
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
  ])
  .meta({ description: 'Message codes defined for PIIS for HTTP Error code 400 (BAD_REQUEST).' })

export type MessageCode400PIISSchema = z.infer<typeof MessageCode400PIISSchema>

export const TppMessage400PIISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode400PIISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage400PIISSchema = z.infer<typeof TppMessage400PIISSchema>

export const Error400NGPIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage400PIISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  })

export type Error400NGPIISSchema = z.infer<typeof Error400NGPIISSchema>

export const MessageCode400PISSchema = z
  .enum([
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
  ])
  .meta({ description: 'Message codes defined for PIS for HTTP Error code 400 (BAD_REQUEST).' })

export type MessageCode400PISSchema = z.infer<typeof MessageCode400PISSchema>

export const TppMessage400PISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode400PISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage400PISSchema = z.infer<typeof TppMessage400PISSchema>

export const Error400NGPISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage400PISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  })

export type Error400NGPISSchema = z.infer<typeof Error400NGPISSchema>

export const MessageCode400SBSSchema = z
  .enum([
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
  ])
  .meta({
    description: 'Message codes defined for signing baskets for HTTP Error code 400 (BAD_REQUEST).',
  })

export type MessageCode400SBSSchema = z.infer<typeof MessageCode400SBSSchema>

export const TppMessage400SBSSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode400SBSSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage400SBSSchema = z.infer<typeof TppMessage400SBSSchema>

export const Error400NGSBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage400SBSSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  })

export type Error400NGSBSSchema = z.infer<typeof Error400NGSBSSchema>

export const Error400PIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode400PIISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode400PIISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIIS.\n',
  })

export type Error400PIISSchema = z.infer<typeof Error400PIISSchema>

export const Error400PISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode400PISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode400PISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIS.\n',
  })

export type Error400PISSchema = z.infer<typeof Error400PISSchema>

export const Error400SBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode400SBSSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode400SBSSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for signing baskets.\n',
  })

export type Error400SBSSchema = z.infer<typeof Error400SBSSchema>

export const MessageCode401AISSchema = z
  .enum([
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
  ])
  .meta({ description: 'Message codes defined for AIS for HTTP Error code 401 (UNAUTHORIZED).' })

export type MessageCode401AISSchema = z.infer<typeof MessageCode401AISSchema>

export const Error401AISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode401AISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode401AISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for AIS.\n',
  })

export type Error401AISSchema = z.infer<typeof Error401AISSchema>

export const TppMessage401AISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode401AISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage401AISSchema = z.infer<typeof TppMessage401AISSchema>

export const Error401NGAISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage401AISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  })

export type Error401NGAISSchema = z.infer<typeof Error401NGAISSchema>

export const MessageCode401PIISSchema = z
  .enum([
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
  ])
  .meta({ description: 'Message codes defined for PIIS for HTTP Error code 401 (UNAUTHORIZED).' })

export type MessageCode401PIISSchema = z.infer<typeof MessageCode401PIISSchema>

export const TppMessage401PIISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode401PIISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage401PIISSchema = z.infer<typeof TppMessage401PIISSchema>

export const Error401NGPIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage401PIISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  })

export type Error401NGPIISSchema = z.infer<typeof Error401NGPIISSchema>

export const MessageCode401PISSchema = z
  .enum([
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
  ])
  .meta({ description: 'Message codes defined for PIS for HTTP Error code 401 (UNAUTHORIZED).' })

export type MessageCode401PISSchema = z.infer<typeof MessageCode401PISSchema>

export const TppMessage401PISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode401PISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage401PISSchema = z.infer<typeof TppMessage401PISSchema>

export const Error401NGPISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage401PISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  })

export type Error401NGPISSchema = z.infer<typeof Error401NGPISSchema>

export const MessageCode401SBSSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Message codes defined for signing baskets for HTTP Error code 401 (UNAUTHORIZED).',
  })

export type MessageCode401SBSSchema = z.infer<typeof MessageCode401SBSSchema>

export const TppMessage401SBSSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode401SBSSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage401SBSSchema = z.infer<typeof TppMessage401SBSSchema>

export const Error401NGSBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage401SBSSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  })

export type Error401NGSBSSchema = z.infer<typeof Error401NGSBSSchema>

export const Error401PIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode401PIISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode401PISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIIS.\n',
  })

export type Error401PIISSchema = z.infer<typeof Error401PIISSchema>

export const Error401PISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode401PISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode401PISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIS.\n',
  })

export type Error401PISSchema = z.infer<typeof Error401PISSchema>

export const Error401SBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode401SBSSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode401SBSSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for signing baskets.\n',
  })

export type Error401SBSSchema = z.infer<typeof Error401SBSSchema>

export const MessageCode403AISSchema = z
  .enum(['CONSENT_UNKNOWN', 'SERVICE_BLOCKED', 'RESOURCE_UNKNOWN', 'RESOURCE_EXPIRED'])
  .meta({ description: 'Message codes defined for AIS for HTTP Error code 403 (FORBIDDEN).' })

export type MessageCode403AISSchema = z.infer<typeof MessageCode403AISSchema>

export const Error403AISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode403AISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode403AISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for AIS.\n',
  })

export type Error403AISSchema = z.infer<typeof Error403AISSchema>

export const TppMessage403AISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode403AISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage403AISSchema = z.infer<typeof TppMessage403AISSchema>

export const Error403NGAISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage403AISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  })

export type Error403NGAISSchema = z.infer<typeof Error403NGAISSchema>

export const MessageCode403PIISSchema = z
  .enum(['CONSENT_UNKNOWN', 'SERVICE_BLOCKED', 'RESOURCE_UNKNOWN', 'RESOURCE_EXPIRED'])
  .meta({ description: 'Message codes defined for PIIS for HTTP Error code 403 (FORBIDDEN).' })

export type MessageCode403PIISSchema = z.infer<typeof MessageCode403PIISSchema>

export const TppMessage403PIISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode403PIISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage403PIISSchema = z.infer<typeof TppMessage403PIISSchema>

export const Error403NGPIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage403PIISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  })

export type Error403NGPIISSchema = z.infer<typeof Error403NGPIISSchema>

export const MessageCode403PISSchema = z
  .enum([
    'CONSENT_UNKNOWN',
    'SERVICE_BLOCKED',
    'RESOURCE_UNKNOWN',
    'RESOURCE_EXPIRED',
    'PRODUCT_INVALID',
  ])
  .meta({
    description:
      'Message codes defined defined for PIS for PIS for HTTP Error code 403 (FORBIDDEN).',
  })

export type MessageCode403PISSchema = z.infer<typeof MessageCode403PISSchema>

export const TppMessage403PISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode403PISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage403PISSchema = z.infer<typeof TppMessage403PISSchema>

export const Error403NGPISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage403PISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  })

export type Error403NGPISSchema = z.infer<typeof Error403NGPISSchema>

export const MessageCode403SBSSchema = z
  .enum(['CONSENT_UNKNOWN', 'SERVICE_BLOCKED', 'RESOURCE_UNKNOWN', 'RESOURCE_EXPIRED'])
  .meta({
    description: 'Message codes defined for signing baskets for HTTP Error code 403 (FORBIDDEN).',
  })

export type MessageCode403SBSSchema = z.infer<typeof MessageCode403SBSSchema>

export const TppMessage403SBSSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode403SBSSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage403SBSSchema = z.infer<typeof TppMessage403SBSSchema>

export const Error403NGSBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage403SBSSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  })

export type Error403NGSBSSchema = z.infer<typeof Error403NGSBSSchema>

export const Error403PIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode403PIISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode403PIISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIIS.\n',
  })

export type Error403PIISSchema = z.infer<typeof Error403PIISSchema>

export const Error403PISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode403PISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode403PISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIS.\n',
  })

export type Error403PISSchema = z.infer<typeof Error403PISSchema>

export const Error403SBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode403SBSSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode403SBSSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for signing baskets.\n',
  })

export type Error403SBSSchema = z.infer<typeof Error403SBSSchema>

export const MessageCode404AISSchema = z
  .literal('RESOURCE_UNKNOWN')
  .meta({ description: 'Message codes defined for AIS for HTTP Error code 404 (NOT FOUND).' })

export type MessageCode404AISSchema = z.infer<typeof MessageCode404AISSchema>

export const Error404AISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode404AISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode404AISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for AIS.\n',
  })

export type Error404AISSchema = z.infer<typeof Error404AISSchema>

export const TppMessage404AISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode404AISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage404AISSchema = z.infer<typeof TppMessage404AISSchema>

export const Error404NGAISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage404AISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  })

export type Error404NGAISSchema = z.infer<typeof Error404NGAISSchema>

export const MessageCode404PIISSchema = z
  .literal('RESOURCE_UNKNOWN')
  .meta({ description: 'Message codes defined for PIIS for HTTP Error code 404 (NOT FOUND).' })

export type MessageCode404PIISSchema = z.infer<typeof MessageCode404PIISSchema>

export const TppMessage404PIISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode404PIISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage404PIISSchema = z.infer<typeof TppMessage404PIISSchema>

export const Error404NGPIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage404PIISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  })

export type Error404NGPIISSchema = z.infer<typeof Error404NGPIISSchema>

export const MessageCode404PISSchema = z
  .enum(['RESOURCE_UNKNOWN', 'PRODUCT_UNKNOWN'])
  .meta({ description: 'Message codes defined for PIS for HTTP Error code 404 (NOT FOUND).' })

export type MessageCode404PISSchema = z.infer<typeof MessageCode404PISSchema>

export const TppMessage404PISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode404PISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage404PISSchema = z.infer<typeof TppMessage404PISSchema>

export const Error404NGPISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage404PISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  })

export type Error404NGPISSchema = z.infer<typeof Error404NGPISSchema>

export const MessageCode404SBSSchema = z
  .literal('RESOURCE_UNKNOWN')
  .meta({
    description: 'Message codes defined for signing baskets for HTTP Error code 404 (NOT FOUND).',
  })

export type MessageCode404SBSSchema = z.infer<typeof MessageCode404SBSSchema>

export const TppMessage404SBSSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode404SBSSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage404SBSSchema = z.infer<typeof TppMessage404SBSSchema>

export const Error404NGSBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage404SBSSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  })

export type Error404NGSBSSchema = z.infer<typeof Error404NGSBSSchema>

export const Error404PIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode404PIISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode404PIISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIIS.\n',
  })

export type Error404PIISSchema = z.infer<typeof Error404PIISSchema>

export const Error404PISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode404PISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode404PISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIS.\n',
  })

export type Error404PISSchema = z.infer<typeof Error404PISSchema>

export const Error404SBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode404SBSSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode404SBSSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for signing baskets.\n',
  })

export type Error404SBSSchema = z.infer<typeof Error404SBSSchema>

export const MessageCode405AISSchema = z
  .literal('SERVICE_INVALID')
  .meta({
    description: 'Message codes defined for AIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
  })

export type MessageCode405AISSchema = z.infer<typeof MessageCode405AISSchema>

export const Error405AISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode405AISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode405AISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for AIS.\n',
  })

export type Error405AISSchema = z.infer<typeof Error405AISSchema>

export const TppMessage405AISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode405AISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage405AISSchema = z.infer<typeof TppMessage405AISSchema>

export const Error405NGAISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage405AISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  })

export type Error405NGAISSchema = z.infer<typeof Error405NGAISSchema>

export const MessageCode405PIISSchema = z
  .literal('SERVICE_INVALID')
  .meta({
    description: 'Message codes defined for PIIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
  })

export type MessageCode405PIISSchema = z.infer<typeof MessageCode405PIISSchema>

export const TppMessage405PIISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode405PIISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage405PIISSchema = z.infer<typeof TppMessage405PIISSchema>

export const Error405NGPIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage405PIISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  })

export type Error405NGPIISSchema = z.infer<typeof Error405NGPIISSchema>

export const MessageCode405PISSchema = z
  .literal('SERVICE_INVALID')
  .meta({
    description:
      'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
  })

export type MessageCode405PISSchema = z.infer<typeof MessageCode405PISSchema>

export const TppMessage405PISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode405PISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage405PISSchema = z.infer<typeof TppMessage405PISSchema>

export const Error405NGPISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage405PISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  })

export type Error405NGPISSchema = z.infer<typeof Error405NGPISSchema>

export const MessageCode405PISCANCSchema = z
  .enum(['CANCELLATION_INVALID', 'SERVICE_INVALID'])
  .meta({
    description:
      'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
  })

export type MessageCode405PISCANCSchema = z.infer<typeof MessageCode405PISCANCSchema>

export const TppMessage405PISCANCSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode405PISCANCSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage405PISCANCSchema = z.infer<typeof TppMessage405PISCANCSchema>

export const Error405NGPISCANCSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage405PISCANCSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  })

export type Error405NGPISCANCSchema = z.infer<typeof Error405NGPISCANCSchema>

export const MessageCode405SBSSchema = z
  .literal('SERVICE_INVALID')
  .meta({
    description: 'Message codes defined for SBS for HTTP Error code 405 (METHOD NOT ALLOWED).',
  })

export type MessageCode405SBSSchema = z.infer<typeof MessageCode405SBSSchema>

export const TppMessage405SBSSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode405SBSSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage405SBSSchema = z.infer<typeof TppMessage405SBSSchema>

export const Error405NGSBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage405SBSSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  })

export type Error405NGSBSSchema = z.infer<typeof Error405NGSBSSchema>

export const Error405PIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode405PIISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode405PIISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIIS.\n',
  })

export type Error405PIISSchema = z.infer<typeof Error405PIISSchema>

export const Error405PISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode405PISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode405PISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIS.\n',
  })

export type Error405PISSchema = z.infer<typeof Error405PISSchema>

export const Error405PISCANCSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode405PISCANCSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode405PISCANCSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for a pament cancelation (PIS).\n',
  })

export type Error405PISCANCSchema = z.infer<typeof Error405PISCANCSchema>

export const Error405SBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode405SBSSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode405SBSSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for signing baskets.\n',
  })

export type Error405SBSSchema = z.infer<typeof Error405SBSSchema>

export const MessageCode406AISSchema = z
  .literal('REQUESTED_FORMATS_INVALID')
  .meta({ description: 'Message codes defined for AIS for HTTP Error code 406 (NOT ACCEPTABLE).' })

export type MessageCode406AISSchema = z.infer<typeof MessageCode406AISSchema>

export const Error406AISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode406AISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode406AISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 406 for AIS.\n',
  })

export type Error406AISSchema = z.infer<typeof Error406AISSchema>

export const TppMessage406AISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode406AISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage406AISSchema = z.infer<typeof TppMessage406AISSchema>

export const Error406NGAISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage406AISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 406.\n',
  })

export type Error406NGAISSchema = z.infer<typeof Error406NGAISSchema>

export const MessageCode409AISSchema = z
  .literal('STATUS_INVALID')
  .meta({ description: 'Message codes defined for AIS for HTTP Error code 409 (CONFLICT).' })

export type MessageCode409AISSchema = z.infer<typeof MessageCode409AISSchema>

export const Error409AISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode409AISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode409AISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for AIS.\n',
  })

export type Error409AISSchema = z.infer<typeof Error409AISSchema>

export const TppMessage409AISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode409AISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage409AISSchema = z.infer<typeof TppMessage409AISSchema>

export const Error409NGAISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage409AISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
    examples: [
      [
        {
          category: 'ERROR',
          code: 'STATUS_INVALID',
          text: 'additional text information of the ASPSP up to 500 characters',
        },
      ],
    ],
  })

export type Error409NGAISSchema = z.infer<typeof Error409NGAISSchema>

export const MessageCode409PIISSchema = z
  .literal('STATUS_INVALID')
  .meta({ description: 'Message codes defined for PIIS for HTTP Error code 409 (CONFLICT).' })

export type MessageCode409PIISSchema = z.infer<typeof MessageCode409PIISSchema>

export const TppMessage409PIISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode409PIISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage409PIISSchema = z.infer<typeof TppMessage409PIISSchema>

export const Error409NGPIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage409PIISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
    examples: [
      [
        {
          category: 'ERROR',
          code: 'STATUS_INVALID',
          text: 'additional text information of the ASPSP up to 500 characters',
        },
      ],
    ],
  })

export type Error409NGPIISSchema = z.infer<typeof Error409NGPIISSchema>

export const MessageCode409PISSchema = z
  .literal('STATUS_INVALID')
  .meta({ description: 'Message codes defined for PIS for HTTP Error code 409 (CONFLICT).' })

export type MessageCode409PISSchema = z.infer<typeof MessageCode409PISSchema>

export const TppMessage409PISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode409PISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage409PISSchema = z.infer<typeof TppMessage409PISSchema>

export const Error409NGPISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage409PISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
    examples: [
      [
        {
          category: 'ERROR',
          code: 'STATUS_INVALID',
          text: 'additional text information of the ASPSP up to 500 characters',
        },
      ],
    ],
  })

export type Error409NGPISSchema = z.infer<typeof Error409NGPISSchema>

export const MessageCode409SBSSchema = z
  .enum(['REFERENCE_STATUS_INVALID', 'STATUS_INVALID'])
  .meta({
    description: 'Message codes defined for signing baskets for HTTP Error code 409 (CONFLICT).',
  })

export type MessageCode409SBSSchema = z.infer<typeof MessageCode409SBSSchema>

export const TppMessage409SBSSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode409SBSSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage409SBSSchema = z.infer<typeof TppMessage409SBSSchema>

export const Error409NGSBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage409SBSSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
    examples: [
      [
        {
          category: 'ERROR',
          code: 'STATUS_INVALID',
          text: 'additional text information of the ASPSP up to 500 characters',
        },
      ],
    ],
  })

export type Error409NGSBSSchema = z.infer<typeof Error409NGSBSSchema>

export const Error409PIISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode409PIISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode409PIISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIIS.\n',
  })

export type Error409PIISSchema = z.infer<typeof Error409PIISSchema>

export const Error409PISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode409PISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode409PISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIS.\n',
  })

export type Error409PISSchema = z.infer<typeof Error409PISSchema>

export const Error409SBSSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode409SBSSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode409SBSSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for signing baskets.\n',
  })

export type Error409SBSSchema = z.infer<typeof Error409SBSSchema>

export const MessageCode429AISSchema = z
  .literal('ACCESS_EXCEEDED')
  .meta({ description: 'Message codes for HTTP Error code 429 (TOO MANY REQUESTS).' })

export type MessageCode429AISSchema = z.infer<typeof MessageCode429AISSchema>

export const Error429AISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    additionalErrors: z
      .array(
        z
          .object({
            code: MessageCode429AISSchema,
            detail: TppErrorDetailSchema.exactOptional(),
            title: TppErrorTitleSchema.exactOptional(),
          })
          .meta({
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807]\nin case of a HTTP error code 429 for.\n',
          }),
      )
      .meta({
        description:
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
      })
      .exactOptional(),
    code: MessageCode429AISSchema,
    detail: z
      .string()
      .max(500)
      .meta({
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .max(70)
      .meta({
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      })
      .exactOptional(),
    type: z
      .url()
      .max(70)
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      }),
  })
  .meta({
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 429 for AIS.\n',
  })

export type Error429AISSchema = z.infer<typeof Error429AISSchema>

export const TppMessage429AISSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode429AISSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage429AISSchema = z.infer<typeof TppMessage429AISSchema>

export const Error429NGAISSchema = z
  .object({
    _links: LinksAllSchema.exactOptional(),
    tppMessages: z.array(TppMessage429AISSchema).exactOptional(),
  })
  .meta({
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 429.\n',
    examples: [
      [
        {
          category: 'ERROR',
          code: 'ACCESS_EXCEEDED',
          text: 'additional text information of the ASPSP up to 500 characters',
        },
      ],
    ],
  })

export type Error429NGAISSchema = z.infer<typeof Error429NGAISSchema>

export const MessageCode2XXSchema = z
  .literal('WARNING')
  .meta({ description: 'Message codes for HTTP Error codes 2XX.' })

export type MessageCode2XXSchema = z.infer<typeof MessageCode2XXSchema>

export const LinksAccountDetailsSchema = z
  .looseObject({
    balances: HrefTypeSchema.exactOptional(),
    transactions: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['balances', 'transactions'].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      'Links to the account, which can be directly used for retrieving account information from this dedicated account.\n\nLinks to "balances" and/or "transactions"\n\nThese links are only supported, when the corresponding consent has been already granted.\n',
  })

export type LinksAccountDetailsSchema = z.infer<typeof LinksAccountDetailsSchema>

export const LinksAccountReportSchema = z
  .looseObject({
    account: HrefTypeSchema,
    first: HrefTypeSchema.exactOptional(),
    last: HrefTypeSchema.exactOptional(),
    next: HrefTypeSchema.exactOptional(),
    previous: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['account', 'first', 'last', 'next', 'previous'].includes(key) ||
        HrefTypeSchema.safeParse(value).success,
    ),
  )

export type LinksAccountReportSchema = z.infer<typeof LinksAccountReportSchema>

export const LinksAuthorisationConfirmationSchema = z
  .looseObject({ scaStatus: HrefTypeSchema.exactOptional() })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['scaStatus'].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP \ndefined extensions):\n\n- 'scaStatus': The link to retrieve the status of the corresponding transaction resource.\n",
  })

export type LinksAuthorisationConfirmationSchema = z.infer<
  typeof LinksAuthorisationConfirmationSchema
>

export const LinksCardAccountReportSchema = z
  .looseObject({
    card: HrefTypeSchema.exactOptional(),
    cardAccount: HrefTypeSchema.exactOptional(),
    first: HrefTypeSchema.exactOptional(),
    last: HrefTypeSchema.exactOptional(),
    next: HrefTypeSchema.exactOptional(),
    previous: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['card', 'cardAccount', 'first', 'last', 'next', 'previous'].includes(key) ||
        HrefTypeSchema.safeParse(value).success,
    ),
  )

export type LinksCardAccountReportSchema = z.infer<typeof LinksCardAccountReportSchema>

export const LinksConsentsSchema = z
  .looseObject({
    confirmation: HrefTypeSchema.exactOptional(),
    scaOAuth: HrefTypeSchema.exactOptional(),
    scaRedirect: HrefTypeSchema.exactOptional(),
    scaStatus: HrefTypeSchema.exactOptional(),
    self: HrefTypeSchema.exactOptional(),
    startAuthorisation: HrefTypeSchema.exactOptional(),
    startAuthorisationWithAuthenticationMethodSelection: HrefTypeSchema.exactOptional(),
    startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuIdentification: HrefTypeSchema.exactOptional(),
    startAuthorisationWithTransactionAuthorisation: HrefTypeSchema.exactOptional(),
    status: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        ].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      "A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response (which might be extended by single ASPSPs as indicated in its XS2A\ndocumentation):\n  * 'scaRedirect': \n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the \n    PSU browser.\n  * 'scaOAuth': \n    In case of an OAuth2 based Redirect Approach, the ASPSP is transmitting the link where the configuration \n    of the OAuth2 Server is defined. \n    The configuration follows the OAuth 2.0 Authorisation Server Metadata specification. \n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n  * 'startAuthorisation': \n    In case, where an explicit start of the transaction authorisation is needed, \n    but no more data needs to be updated (no authentication method to be selected, \n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while selecting the authentication method. This link is contained under exactly the same conditions \n    as the data element 'scaMethods' \n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while authorising the transaction e.g. by uploading an OTP received by SMS.\n  * 'self': \n    The link to the Establish Account Information Consent resource created by this request. \n    This link can be used to retrieve the resource data. \n  * 'status': \n    The link to retrieve the status of the account information consent.\n  * 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource. \n    This link is only contained, if an authorisation sub-resource has been already created.\n",
  })

export type LinksConsentsSchema = z.infer<typeof LinksConsentsSchema>

export const LinksDownloadSchema = z
  .looseObject({ download: HrefTypeSchema })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['download'].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      'A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response:\n  - "download": a link to a resource, where the transaction report might be downloaded from in\n  case where transaction reports have a huge size.\n\nRemark: This feature shall only be used where camt-data is requested which has a huge size.\n',
  })

export type LinksDownloadSchema = z.infer<typeof LinksDownloadSchema>

export const LinksGetConsentSchema = z
  .looseObject({
    account: HrefTypeSchema.exactOptional(),
    'card-account': HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['account', 'card-account'].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      'A list of hyperlinks to be recognised by the TPP.\n\nLinks of type "account" and/or "cardAccount", depending on the nature of the consent.\n',
  })

export type LinksGetConsentSchema = z.infer<typeof LinksGetConsentSchema>

export const LinksPaymentInitiationSchema = z
  .looseObject({
    confirmation: HrefTypeSchema.exactOptional(),
    scaOAuth: HrefTypeSchema.exactOptional(),
    scaRedirect: HrefTypeSchema.exactOptional(),
    scaStatus: HrefTypeSchema.exactOptional(),
    self: HrefTypeSchema.exactOptional(),
    startAuthorisation: HrefTypeSchema.exactOptional(),
    startAuthorisationWithAuthenticationMethodSelection: HrefTypeSchema.exactOptional(),
    startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuIdentification: HrefTypeSchema.exactOptional(),
    startAuthorisationWithTransactionAuthorisation: HrefTypeSchema.exactOptional(),
    status: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        ].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      "A list of hyperlinks to be recognised by the TPP.\nThe actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when\nprocessing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n* 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the PSU browser.\n* 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation\n  Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server. \n* 'startAuthorisation': \n  In case, where an explicit start of the transaction authorisation is needed, but no more data needs to be updated \n  (no authentication method to be selected, no PSU identification nor PSU authentication data to be uploaded).\n* 'startAuthorisationWithPsuIdentification':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU identification data.\n* 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n* 'startAuthorisationWithAuthenticationMethodSelection':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  selecting the authentication method.\n  This link is contained under exactly the same conditions as the data element \"scaMethods\"\n* 'startAuthorisationWithTransactionAuthorisation':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  authorising the transaction e.g. by uploading an OTP received by SMS.\n* 'self':\n  The link to the payment initiation resource created by this request.\n  This link can be used to retrieve the resource data.\n* 'status':\n  The link to retrieve the transaction status of the payment initiation.\n* 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n  This link is only contained, if an authorisation sub-resource has been already created.\n",
    examples: [
      {
        scaRedirect: { href: 'https://www.testbank.com/asdfasdfasdf' },
        self: { href: '/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983' },
      },
    ],
  })

export type LinksPaymentInitiationSchema = z.infer<typeof LinksPaymentInitiationSchema>

export const LinksPaymentInitiationCancelSchema = z
  .looseObject({
    startAuthorisation: HrefTypeSchema.exactOptional(),
    startAuthorisationWithAuthenticationMethodSelection: HrefTypeSchema.exactOptional(),
    startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuIdentification: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        [
          'startAuthorisation',
          'startAuthorisationWithAuthenticationMethodSelection',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithPsuAuthentication',
          'startAuthorisationWithPsuIdentification',
        ].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the\ndynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n  * 'startAuthorisation':\n    In case, where just the authorisation process of the cancellation needs to be started,\n    but no additional data needs to be updated for time being (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    In case where a PSU identification needs to be updated when starting the cancellation authorisation:\n    The link to the cancellation-authorisations end-point, where the cancellation sub-resource has to be \n    generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    In case of a yet to be created authorisation sub-resource: The link to the cancalation authorisation end-point,\n    where the authorisation sub-resource has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the cancellation-authorisation sub-resource has to be\n    generated while selecting the authentication method. This link is contained under exactly the same\n    conditions as the data element 'scaMethods'\n",
  })

export type LinksPaymentInitiationCancelSchema = z.infer<typeof LinksPaymentInitiationCancelSchema>

export const LinksSelectPsuAuthenticationMethodSchema = z
  .looseObject({
    authoriseTransaction: HrefTypeSchema.exactOptional(),
    confirmation: HrefTypeSchema.exactOptional(),
    scaOAuth: HrefTypeSchema.exactOptional(),
    scaRedirect: HrefTypeSchema.exactOptional(),
    scaStatus: HrefTypeSchema.exactOptional(),
    updateAdditionalEncryptedPsuAuthentication: HrefTypeSchema.exactOptional(),
    updateAdditionalPsuAuthentication: HrefTypeSchema.exactOptional(),
    updatePsuAuthentication: HrefTypeSchema.exactOptional(),
    updatePsuIdentification: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        ].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in\nthe response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\n**Remark:** This method can be applied before or after PSU identification.\nThis leads to many possible hyperlink responses.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the\n  configuration of the Authorisation Server can be retrieved.\n  The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'updatePsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n  - 'updateEncryptedPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication encrypted data needs to be uploaded.\n- 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n- 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  })

export type LinksSelectPsuAuthenticationMethodSchema = z.infer<
  typeof LinksSelectPsuAuthenticationMethodSchema
>

export const LinksSigningBasketSchema = z
  .object({
    scaOAuth: HrefTypeSchema.exactOptional(),
    scaRedirect: HrefTypeSchema.exactOptional(),
    scaStatus: HrefTypeSchema.exactOptional(),
    self: HrefTypeSchema.exactOptional(),
    startAuthorisation: HrefTypeSchema.exactOptional(),
    startAuthorisationWithAuthenticationMethodSelection: HrefTypeSchema.exactOptional(),
    startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuIdentification: HrefTypeSchema.exactOptional(),
    startAuthorisationWithTransactionAuthorisation: HrefTypeSchema.exactOptional(),
    status: HrefTypeSchema.exactOptional(),
  })
  .meta({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n  * 'scaRedirect':\n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to\n    which to redirect the PSU browser.\n  * 'scaOAuth':\n    In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of\n    the Authorisation Server can be retrieved. The configuration follows the\n    OAuth 2.0 Authorisation Server Metadata specification.\n  * 'startAuthorisation':\n    In case, where an explicit start of the transaction authorisation is needed,\n    but no more data needs to be updated (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has\n    to be generated while uploading the encrypted PSU authentication data.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while selecting the authentication method.\n    This link is contained under exactly the same conditions as the data element 'scaMethods'\n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while authorising the transaction e.g. by uploading an\n    OTP received by SMS.\n  * 'self':\n    The link to the payment initiation resource created by this request.\n    This link can be used to retrieve the resource data.\n  * 'status':\n    The link to retrieve the transaction status of the payment initiation.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n    This link is only contained, if an authorisation sub-resource has been already created.\n",
  })

export type LinksSigningBasketSchema = z.infer<typeof LinksSigningBasketSchema>

export const LinksStartScaProcessSchema = z
  .looseObject({
    authoriseTransaction: HrefTypeSchema.exactOptional(),
    confirmation: HrefTypeSchema.exactOptional(),
    scaOAuth: HrefTypeSchema.exactOptional(),
    scaRedirect: HrefTypeSchema.exactOptional(),
    scaStatus: HrefTypeSchema.exactOptional(),
    selectAuthenticationMethod: HrefTypeSchema.exactOptional(),
    startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema.exactOptional(),
    startAuthorisationWithPsuAuthentication: HrefTypeSchema.exactOptional(),
    updatePsuIdentification: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        ].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n- 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n- 'selectAuthenticationMethod':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the selected authentication method needs to be uploaded.\n  This link is contained under exactly the same conditions as the data element 'scaMethods'.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  })

export type LinksStartScaProcessSchema = z.infer<typeof LinksStartScaProcessSchema>

export const LinksTransactionDetailsSchema = z
  .looseObject({ transactionDetails: HrefTypeSchema })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['transactionDetails'].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )

export type LinksTransactionDetailsSchema = z.infer<typeof LinksTransactionDetailsSchema>

export const LinksUpdatePsuAuthenticationSchema = z
  .looseObject({
    authoriseTransaction: HrefTypeSchema.exactOptional(),
    scaStatus: HrefTypeSchema.exactOptional(),
    selectAuthenticationMethod: HrefTypeSchema.exactOptional(),
    updateAdditionalEncryptedPsuAuthentication: HrefTypeSchema.exactOptional(),
    updateAdditionalPsuAuthentication: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        [
          'authoriseTransaction',
          'scaStatus',
          'selectAuthenticationMethod',
          'updateAdditionalEncryptedPsuAuthentication',
          'updateAdditionalPsuAuthentication',
        ].includes(key) || HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      "A list of hyperlinks to be recognised by the TPP. Might be contained, if several authentication methods\nare available for the PSU.\nType of links admitted in this response:\n  * 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n    This link is only contained in rare cases,\n    where such additional passwords are needed for PSU authentications.\n  * 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n    This link is only contained in rare cases, where such additional passwords are needed for PSU authentications.\n  * 'selectAuthenticationMethod':\n    This is a link to a resource, where the TPP can select the applicable second factor authentication\n    methods for the PSU, if there were several available authentication methods.\n    This link is only contained, if the PSU is already identified or authenticated with the first relevant\n    factor or alternatively an access token, if SCA is required and if the PSU has a choice between different\n    authentication methods.\n    If this link is contained, then there is also the data element 'scaMethods' contained in the response body.\n  * 'authoriseTransaction': \n    The link to the resource, where the \"Transaction authorisation request\" is sent to. \n    This is the link to the resource which will authorise the transaction by checking the SCA authentication \n    data within the Embedded SCA approach.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  })

export type LinksUpdatePsuAuthenticationSchema = z.infer<typeof LinksUpdatePsuAuthenticationSchema>

export const LinksUpdatePsuIdentificationSchema = z
  .looseObject({
    scaStatus: HrefTypeSchema.exactOptional(),
    selectAuthenticationMethod: HrefTypeSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['scaStatus', 'selectAuthenticationMethod'].includes(key) ||
        HrefTypeSchema.safeParse(value).success,
    ),
  )
  .meta({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP\ndefined extensions):\n\n- 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n- 'selectAuthenticationMethod': This is a link to a resource, where the TPP can select the applicable second factor authentication methods for the PSU, if there are several available authentication methods and if the PSU is already sufficiently authenticated.. If this link is contained, then there is also the data element \"scaMethods\" contained in the response body.\n",
  })

export type LinksUpdatePsuIdentificationSchema = z.infer<typeof LinksUpdatePsuIdentificationSchema>

export const AdditionalInformationAccessSchema = z
  .object({
    ownerName: z
      .array(AccountReference16CHSchema)
      .meta({
        description:
          'Is asking for account owner name of the accounts referenced within. \nIf the array is empty in the request, the TPP is asking for the account \nowner name of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, balances or transactions shall be empty, if used.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the ownerName consent can be accepted by providing the accounts on which the ownerName will \nbe delivered. \nThis array can be empty.\n',
      })
      .exactOptional(),
    trustedBeneficiaries: z
      .array(AccountReference16CHSchema)
      .meta({
        description:
          'Optional if supported by API provider.\nIs asking for the trusted beneficiaries related to the accounts referenced within and related to the PSU.\nIf the array is empty in the request, the TPP is asking for the lists of trusted beneficiaries of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue by the PSU if also the account lists addressed \nby the tags “accounts”, “balances” or “transactions” are empty.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the trustedBeneficiaries consent can be accepted by providing the accounts on which the list of trusted beneficiaries will be delivered. \nThis array can be empty.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Optional if supported by API provider.\n\nIs asking for additional information as added within this structured object.\nThe usage of this data element requires at least one of the entries "accounts", \n"transactions" or "balances" also to be contained in the object. \nIf detailed accounts are referenced, it is required in addition that any account addressed within \nthe additionalInformation attribute is also addressed by at least one of the attributes "accounts", \n"transactions" or "balances".\n',
  })

export type AdditionalInformationAccessSchema = z.infer<typeof AdditionalInformationAccessSchema>

export const AccountAccessSchema = z
  .object({
    accounts: z
      .array(AccountReference16CHSchema)
      .meta({
        description:
          'Is asking for detailed account information. \n\nIf the array is empty in a request, the TPP is asking for an accessible account list. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for balances, additionalInformation sub attributes or transactions shall be empty, if used.\n',
      })
      .exactOptional(),
    additionalInformation: AdditionalInformationAccessSchema.exactOptional(),
    allPsd2: z
      .enum(['allAccounts', 'allAccountsWithOwnerName'])
      .meta({
        description:
          'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
      })
      .exactOptional(),
    availableAccounts: z
      .enum(['allAccounts', 'allAccountsWithOwnerName'])
      .meta({
        description:
          'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
      })
      .exactOptional(),
    availableAccountsWithBalance: z
      .enum(['allAccounts', 'allAccountsWithOwnerName'])
      .meta({
        description:
          'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
      })
      .exactOptional(),
    balances: z
      .array(AccountReference16CHSchema)
      .meta({
        description:
          'Is asking for balances of the addressed accounts.\n\nIf the array is empty in the request, the TPP is asking for the balances of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or transactions shall be empty, if used.\n',
      })
      .exactOptional(),
    restrictedTo: z
      .array(CashAccountTypeSchema)
      .meta({
        description:
          'If the TPP requests access to accounts via availableAccounts (List of available accounts), global \nor bank driven consents, the TPP may include this element to restrict access to the referred \naccount types. Absence of the element is interpreted as "no restriction" (therefore access to \naccounts of all types is requested). The element may only occur, if each of the elements \n  - accounts \n  - balances \n  - transactions \nis either not present or contains an empty array. \n',
      })
      .exactOptional(),
    transactions: z
      .array(AccountReference16CHSchema)
      .meta({
        description:
          'Is asking for transactions of the addressed accounts. \n\nIf the array is empty in the request, the TPP is asking for the transactions of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or balances shall be empty, if used.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Requested access services for a consent.\n' })

export type AccountAccessSchema = z.infer<typeof AccountAccessSchema>

export const BalanceTypeSchema = z
  .enum([
    'closingBooked',
    'expected',
    'openingBooked',
    'interimAvailable',
    'interimBooked',
    'forwardAvailable',
    'nonInvoiced',
  ])
  .meta({
    description:
      'The following balance types are defined:\n  - "closingBooked":\n    Balance of the account at the end of the pre-agreed account reporting period.\n    It is the sum of the opening booked balance at the beginning of the period and all entries booked\n    to the account during the pre-agreed account reporting period.\n\n    For card-accounts, this is composed of\n\n      - invoiced, but not yet paid entries\n\n  - "expected":\n    Balance composed of booked entries and pending items known at the time of calculation,\n    which projects the end of day balance if everything is booked on the account and no other entry is posted.\n    \n    For card accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries and\n      - pending items (not yet booked)\n    \n    For card-accounts:\n\n    "money to spend with the value of a pre-approved credit limit on the card account"\n\n  - "openingBooked":\n    Book balance of the account at the beginning of the account reporting period.\n    It always equals the closing book balance from the previous report.\n  - "interimAvailable":\n    Available balance calculated in the course of the account ?servicer?s business day,\n    at the time specified, and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation\n    time/period specified.\n    \n    For card-accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries\n  - "interimBooked":\n    Balance calculated in the course of the account servicer\'s business day, at the time specified,\n    and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation time/period\n    specified.\n  - "forwardAvailable":\n    Forward available balance of money that is at the disposal of the account owner on the date specified.\n  - "nonInvoiced":\n    Only for card accounts, to be checked yet.\n',
  })

export type BalanceTypeSchema = z.infer<typeof BalanceTypeSchema>

export const BalanceSchema = z
  .object({
    balanceAmount: AmountSchema,
    balanceType: BalanceTypeSchema,
    creditLimitIncluded: z
      .boolean()
      .meta({
        description:
          'A flag indicating if the credit limit of the corresponding account\nis included in the calculation of the balance, where applicable.\n',
        examples: [false],
      })
      .exactOptional(),
    lastChangeDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'This data element might be used to indicate e.g. with the expected or booked balance that no action is known\non the account, which is not yet booked.\n',
      })
      .exactOptional(),
    lastCommittedTransaction: z
      .string()
      .max(35)
      .meta({
        description:
          '"entryReference" of the last commited transaction to support the TPP in identifying whether all\nPSU transactions are already known.\n',
      })
      .exactOptional(),
    referenceDate: z.iso
      .date()
      .meta({ description: 'Indicates the date of the balance.' })
      .exactOptional(),
  })
  .meta({ description: 'A single balance element.\n' })

export type BalanceSchema = z.infer<typeof BalanceSchema>

export const BalanceListSchema = z
  .array(BalanceSchema)
  .meta({
    description:
      'A list of balances regarding this account, e.g. the current balance, the last booked balance.\nThe list might be restricted to the current balance.\n',
  })

export type BalanceListSchema = z.infer<typeof BalanceListSchema>

export const BbanSchema = z
  .string()
  .regex(/[a-zA-Z0-9]{1,30}/)
  .meta({
    description:
      'Basic Bank Account Number (BBAN) Identifier.\n\nThis data element can be used in the body of the consent request.\n  Message for retrieving account access consent from this account. This\n  data elements is used for payment accounts which have no IBAN.\n  ISO20022: Basic Bank Account Number (BBAN). \n  \n  Identifier used nationally by financial institutions, i.e., in individual countries, \n  generally as part of a National Account Numbering Scheme(s), \n  which uniquely identifies the account of a customer.\n',
    examples: ['BARC12345612345678'],
  })

export type BbanSchema = z.infer<typeof BbanSchema>

export const DisplayNameSchema = z
  .string()
  .max(70)
  .meta({ description: 'Name of the account as defined by the PSU within online channels.\n' })

export type DisplayNameSchema = z.infer<typeof DisplayNameSchema>

export const MsisdnSchema = z
  .string()
  .max(35)
  .meta({ description: 'Mobile phone number.', examples: ['+49 170 1234567'] })

export type MsisdnSchema = z.infer<typeof MsisdnSchema>

export const OwnerNameSchema = z
  .string()
  .max(140)
  .meta({
    description:
      'Name of the legal account owner. \nIf there is more than one owner, then e.g. two names might be noted here.\n\nFor a corporate account, the corporate name is used for this attribute.\nEven if supported by the ASPSP, the provision of this field might depend on the fact whether an explicit consent to this specific additional account information has been given by the PSU.\n',
    examples: ['John Doe'],
  })

export type OwnerNameSchema = z.infer<typeof OwnerNameSchema>

export const AccountStatusSchema = z
  .enum(['enabled', 'deleted', 'blocked'])
  .meta({
    description:
      'Account status. The value is one of the following:\n  - "enabled": account is available\n  - "deleted": account is terminated\n  - "blocked": account is blocked e.g. for legal reasons\nIf this field is not used, than the account is available in the sense of this specification.\n',
  })

export type AccountStatusSchema = z.infer<typeof AccountStatusSchema>

export const AccountDetailsSchema = z
  .object({
    _links: LinksAccountDetailsSchema.exactOptional(),
    balances: BalanceListSchema.exactOptional(),
    bban: BbanSchema.exactOptional(),
    bic: BicfiSchema.exactOptional(),
    cashAccountType: CashAccountTypeSchema.exactOptional(),
    currency: CurrencyCodeSchema,
    details: z
      .string()
      .max(500)
      .meta({
        description:
          'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
      })
      .exactOptional(),
    displayName: DisplayNameSchema.exactOptional(),
    iban: IbanSchema.exactOptional(),
    linkedAccounts: z
      .string()
      .max(70)
      .meta({
        description:
          'Case of a set of pending card transactions, the APSP will provide the relevant cash account the card is set up on.',
      })
      .exactOptional(),
    msisdn: MsisdnSchema.exactOptional(),
    name: z
      .string()
      .max(70)
      .meta({
        description:
          'Name of the account, as assigned by the ASPSP, in agreement with the account owner in order to provide an additional means of identification of the account.',
      })
      .exactOptional(),
    ownerName: OwnerNameSchema.exactOptional(),
    product: z
      .string()
      .max(35)
      .meta({ description: 'Product name of the bank for this account, proprietary definition.' })
      .exactOptional(),
    resourceId: z
      .string()
      .meta({
        description:
          'This shall be filled, if addressable resource are created by the ASPSP on the /accounts or /card-accounts endpoint.',
      })
      .exactOptional(),
    status: AccountStatusSchema.exactOptional(),
    usage: z
      .enum(['PRIV', 'ORGA'])
      .meta({
        description:
          'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The ASPSP shall give at least one of the account reference identifiers:\n  - iban\n  - bban\n  - pan\n  - maskedPan\n  - msisdn\nIf the account is a multicurrency account currency code in "currency" is set to "XXX".\n',
  })

export type AccountDetailsSchema = z.infer<typeof AccountDetailsSchema>

export const AccountIdSchema = z
  .string()
  .meta({
    description:
      'This identification is denoting the addressed account, where the transaction has been performed.',
    examples: ['qwer3456tzui7890'],
  })

export type AccountIdSchema = z.infer<typeof AccountIdSchema>

export const AccountListSchema = z
  .object({ accounts: z.array(AccountDetailsSchema) })
  .meta({ description: 'List of accounts with details.\n' })

export type AccountListSchema = z.infer<typeof AccountListSchema>

export const AdditionalInformationSchema = z
  .string()
  .max(500)
  .meta({
    description:
      'Might be used by the ASPSP to transport additional transaction related information to the PSU\n',
    examples: ['Some additional transaction related information.'],
  })

export type AdditionalInformationSchema = z.infer<typeof AdditionalInformationSchema>

export const DayOfExecutionSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Day of execution as string.\n\nThis string consists of up two characters.\nLeading zeroes are not allowed.\n\n31 is ultimo of the month.\n',
  })

export type DayOfExecutionSchema = z.infer<typeof DayOfExecutionSchema>

export const EndDateSchema = z.iso
  .date()
  .meta({
    description:
      'The last applicable day of execution.\nIf not given, it is an infinite standing order.\n',
  })

export type EndDateSchema = z.infer<typeof EndDateSchema>

export const ExecutionRuleSchema = z
  .enum(['following', 'preceding'])
  .meta({
    description:
      '"following" or "preceding" supported as values.\nThis data attribute defines the behaviour when recurring payment dates falls on a weekend or bank holiday.\nThe payment is then executed either the "preceding" or "following" working day.\nASPSP might reject the request due to the communicated value, if rules in Online-Banking are not supporting\nthis execution rule.\n',
  })

export type ExecutionRuleSchema = z.infer<typeof ExecutionRuleSchema>

export const FrequencyCodeSchema = z
  .enum([
    'Daily',
    'Weekly',
    'EveryTwoWeeks',
    'Monthly',
    'EveryTwoMonths',
    'Quarterly',
    'SemiAnnual',
    'Annual',
    'MonthlyVariable',
  ])
  .meta({
    description:
      'The following codes from the "EventFrequency7Code" of ISO 20022 are supported:\n- "Daily"\n- "Weekly"\n- "EveryTwoWeeks"\n- "Monthly"\n- "EveryTwoMonths"\n- "Quarterly"\n- "SemiAnnual"\n- "Annual"\n- "MonthlyVariable"\n',
  })

export type FrequencyCodeSchema = z.infer<typeof FrequencyCodeSchema>

export const MonthsOfExecutionSchema = z
  .array(z.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']))
  .meta({
    description:
      'The format is following the regular expression \\d{1,2}. \nThe array is restricted to 11 entries. \nThe values contained in the array entries shall all be different and the maximum value of one entry is 12.\nThis attribute is contained if and only if the frequency equals "MonthlyVariable".\nExample: An execution on January, April and October each year is addressed by ["1", "4", "10"].\n',
  })

export type MonthsOfExecutionSchema = z.infer<typeof MonthsOfExecutionSchema>

export const StartDateSchema = z.iso
  .date()
  .meta({
    description:
      'The first applicable day of execution starting from this date is the first payment.\n',
  })

export type StartDateSchema = z.infer<typeof StartDateSchema>

export const StandingOrderDetailsSchema = z
  .object({
    dayOfExecution: DayOfExecutionSchema.exactOptional(),
    endDate: EndDateSchema.exactOptional(),
    executionRule: ExecutionRuleSchema.exactOptional(),
    frequency: FrequencyCodeSchema,
    limitAmount: AmountSchema.exactOptional(),
    monthsOfExecution: MonthsOfExecutionSchema.exactOptional(),
    multiplicator: z
      .int()
      .meta({
        description:
          'This is multiplying the given frequency resulting the exact frequency,\ne.g. Frequency=weekly and multiplicator=3 means every 3 weeks.\nRemark: This attribute is rarely supported in the market.\n',
      })
      .exactOptional(),
    startDate: StartDateSchema,
    withinAMonthFlag: z
      .boolean()
      .meta({
        description:
          'This element is only used in case of frequency equals "Monthly".\n\nIf this element equals false it has no effect.\nIf this element equals true, then the execution rule is overruled if the day of execution would fall into a different month using the execution rule.\n\nExample: executionRule equals "preceding", dayOfExecution equals "02" and the second of a month is a Sunday. \nIn this case, the transaction date would be on the last day of the month before.\n This would be overruled if withinAMonthFlag equals true and the payment is processed on Monday the third of the Month.\nRemark: This attribute is rarely supported in the market.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of underlying standing orders.\n' })

export type StandingOrderDetailsSchema = z.infer<typeof StandingOrderDetailsSchema>

export const AdditionalInformationStructuredSchema = z
  .object({ standingOrderDetails: StandingOrderDetailsSchema })
  .meta({
    description:
      'Is used if and only if the bookingStatus entry equals "information". \nEvery active standing order related to the dedicated payment account result into one entry.\n',
  })

export type AdditionalInformationStructuredSchema = z.infer<
  typeof AdditionalInformationStructuredSchema
>

export const BankTransactionCodeSchema = z
  .string()
  .meta({
    description:
      "Bank transaction code as used by the ASPSP and using the sub elements of this structured code defined by ISO 20022.\n\nThis code type is concatenating the three ISO20022 Codes\n  * Domain Code,\n  * Family Code, and\n  * SubFamiliy Code\nby hyphens, resulting in 'DomainCode'-'FamilyCode'-'SubFamilyCode'.\n",
    examples: ['PMNT-RDDT-ESDD'],
  })

export type BankTransactionCodeSchema = z.infer<typeof BankTransactionCodeSchema>

export const BookingDateSchema = z.iso
  .date()
  .meta({ description: 'The date when an entry is posted to an account on the ASPSPs books.\n' })

export type BookingDateSchema = z.infer<typeof BookingDateSchema>

export const EntryDetailsSchema = z
  .array(EntryDetailsElementSchema)
  .meta({
    description:
      'Might be used by the ASPSP to transport details about transactions within a batch.\n',
  })

export type EntryDetailsSchema = z.infer<typeof EntryDetailsSchema>

export const EntryReferenceSchema = z
  .string()
  .max(35)
  .meta({
    description:
      'Is the identification of the transaction as used e.g. for reference for deltafunction on application level.\nThe same identification as for example used within camt.05x messages.\n',
  })

export type EntryReferenceSchema = z.infer<typeof EntryReferenceSchema>

export const ProprietaryBankTransactionCodeSchema = z
  .string()
  .max(35)
  .meta({
    description:
      'Proprietary bank transaction code as used within a community or within an ASPSP e.g.\nfor MT94x based transaction reports.\n',
  })

export type ProprietaryBankTransactionCodeSchema = z.infer<
  typeof ProprietaryBankTransactionCodeSchema
>

export const RemittanceInformationStructuredMax140Schema = z
  .string()
  .max(140)
  .meta({ description: 'Structured remittance information Max\n' })

export type RemittanceInformationStructuredMax140Schema = z.infer<
  typeof RemittanceInformationStructuredMax140Schema
>

export const TransactionIdSchema = z
  .string()
  .meta({
    description:
      'This identification is given by the attribute transactionId of the corresponding entry of a transaction list.\n',
    examples: ['3dc3d5b3-7023-4848-9853-f5400a64e80f'],
  })

export type TransactionIdSchema = z.infer<typeof TransactionIdSchema>

export const TransactionsSchema = z
  .object({
    _links: LinksTransactionDetailsSchema.exactOptional(),
    additionalInformation: AdditionalInformationSchema.exactOptional(),
    additionalInformationStructured: AdditionalInformationStructuredSchema.exactOptional(),
    balanceAfterTransaction: BalanceSchema.exactOptional(),
    bankTransactionCode: BankTransactionCodeSchema.exactOptional(),
    batchIndicator: z
      .boolean()
      .meta({
        description: 'If this indicator equals true, then the related entry is a batch entry.\n',
      })
      .exactOptional(),
    batchNumberOfTransactions: z
      .int()
      .meta({
        description:
          'Shall be used if and only if the batchIndicator is contained and equals true.\n',
      })
      .exactOptional(),
    bookingDate: BookingDateSchema.exactOptional(),
    checkId: z
      .string()
      .max(35)
      .meta({ description: 'Identification of a Cheque.' })
      .exactOptional(),
    creditorAccount: AccountReference16CHSchema.exactOptional(),
    creditorAgent: BicfiSchema.exactOptional(),
    creditorId: CreditorIdSchema.exactOptional(),
    creditorName: CreditorNameSchema.exactOptional(),
    currencyExchange: ReportExchangeRateListSchema.exactOptional(),
    debtorAccount: AccountReference16CHSchema.exactOptional(),
    debtorAgent: BicfiSchema.exactOptional(),
    debtorName: DebtorNameSchema.exactOptional(),
    endToEndId: z
      .string()
      .max(35)
      .meta({ description: 'Unique end to end identity.' })
      .exactOptional(),
    entryDetails: EntryDetailsSchema.exactOptional(),
    entryReference: EntryReferenceSchema.exactOptional(),
    mandateId: z
      .string()
      .max(35)
      .meta({ description: 'Identification of Mandates, e.g. a SEPA Mandate ID.' })
      .exactOptional(),
    proprietaryBankTransactionCode: ProprietaryBankTransactionCodeSchema.exactOptional(),
    purposeCode: PurposeCodeSchema.exactOptional(),
    remittanceInformationStructured: RemittanceInformationStructuredMax140Schema.exactOptional(),
    remittanceInformationStructuredArray:
      RemittanceInformationStructuredArraySchema.exactOptional(),
    remittanceInformationUnstructured: RemittanceInformationUnstructuredSchema.exactOptional(),
    remittanceInformationUnstructuredArray:
      RemittanceInformationUnstructuredArraySchema.exactOptional(),
    transactionAmount: AmountSchema,
    transactionId: TransactionIdSchema.exactOptional(),
    ultimateCreditor: UltimateCreditorSchema.exactOptional(),
    ultimateDebtor: UltimateDebtorSchema.exactOptional(),
    valueDate: z.iso
      .date()
      .meta({
        description:
          'The Date at which assets become available to the account owner in case of a credit.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Transaction details.' })

export type TransactionsSchema = z.infer<typeof TransactionsSchema>

export const TransactionListSchema = z
  .array(TransactionsSchema)
  .meta({ description: 'Array of transaction details.' })

export type TransactionListSchema = z.infer<typeof TransactionListSchema>

export const AccountReportSchema = z
  .object({
    _links: LinksAccountReportSchema,
    booked: TransactionListSchema.exactOptional(),
    information: TransactionListSchema.exactOptional(),
    pending: TransactionListSchema.exactOptional(),
  })
  .meta({
    description:
      'JSON based account report.\nThis account report contains transactions resulting from the query parameters.\n\n\'booked\' shall be contained if bookingStatus parameter is set to "booked" or "both".\n\n\'pending\' is not contained if the bookingStatus parameter is set to "booked" or "information".\n\n\'information\' Only contained if the bookingStatus is set to "information" and if supported by ASPSP.\n',
  })

export type AccountReportSchema = z.infer<typeof AccountReportSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/[A-Z]{2}/)
  .meta({ description: 'ISO 3166 ALPHA2 country code.', examples: ['SE'] })

export type CountryCodeSchema = z.infer<typeof CountryCodeSchema>

export const AddressSchema = z
  .object({
    buildingNumber: z.string().exactOptional(),
    country: CountryCodeSchema,
    postCode: z.string().exactOptional(),
    streetName: z.string().max(70).exactOptional(),
    townName: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        buildingnNumber: '89',
        country: 'FR',
        postCode: '75000',
        streetName: 'rue blue',
        townName: 'Paris',
      },
    ],
  })

export type AddressSchema = z.infer<typeof AddressSchema>

export const AuthenticationMethodIdSchema = z
  .string()
  .max(35)
  .meta({
    description:
      'An identification provided by the ASPSP for the later identification of the authentication method selection.\n',
    examples: ['myAuthenticationID'],
  })

export type AuthenticationMethodIdSchema = z.infer<typeof AuthenticationMethodIdSchema>

export const AuthenticationTypeSchema = z
  .enum(['SMS_OTP', 'CHIP_OTP', 'PHOTO_OTP', 'PUSH_OTP', 'SMTP_OTP'])
  .meta({
    description:
      "Type of the authentication method.\n\nMore authentication types might be added during implementation projects and documented in the ASPSP documentation.\n\n  - 'SMS_OTP': An SCA method, where an OTP linked to the transaction to be authorised is sent to the PSU through a SMS channel.\n  - 'CHIP_OTP': An SCA method, where an OTP is generated by a chip card, e.g. a TOP derived from an EMV cryptogram. \n    To contact the card, the PSU normally needs a (handheld) device. \n    With this device, the PSU either reads the challenging data through a visual interface like flickering or \n    the PSU types in the challenge through the device key pad. \n    The device then derives an OTP from the challenge data and displays the OTP to the PSU.\n  - 'PHOTO_OTP': An SCA method, where the challenge is a QR code or similar encoded visual data\n    which can be read in by a consumer device or specific mobile app.\n    The device resp. the specific app than derives an OTP from the visual challenge data and displays\n    the OTP to the PSU.\n  - 'PUSH_OTP': An OTP is pushed to a dedicated authentication APP and displayed to the PSU.\n  - 'SMTP_OTP': An OTP is sent via email to the PSU.\n",
  })

export type AuthenticationTypeSchema = z.infer<typeof AuthenticationTypeSchema>

export const AuthenticationObjectSchema = z
  .object({
    authenticationMethodId: AuthenticationMethodIdSchema,
    authenticationType: AuthenticationTypeSchema,
    authenticationVersion: z
      .string()
      .meta({
        description:
          'Depending on the "authenticationType".\nThis version can be used by differentiating authentication tools used within performing OTP generation in the same authentication type.\nThis version can be referred to in the ASPSP?s documentation.\n',
      })
      .exactOptional(),
    explanation: z
      .string()
      .meta({
        description: 'Detailed information about the SCA method for the PSU.\n',
        examples: ['Detailed information about the SCA method for the PSU.'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This is the name of the authentication method defined by the PSU in the Online Banking frontend of the ASPSP.\nAlternatively this could be a description provided by the ASPSP like "SMS OTP on phone +49160 xxxxx 28".\nThis name shall be used by the TPP when presenting a list of authentication methods to the PSU, if available.\n',
        examples: ['SMS OTP on phone +49160 xxxxx 28'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Authentication object.\n' })

export type AuthenticationObjectSchema = z.infer<typeof AuthenticationObjectSchema>

export const AuthorisationConfirmationSchema = z
  .object({
    confirmationCode: z
      .string()
      .meta({
        description:
          'Confirmation Code as retrieved by the TPP from the redirect based SCA process.',
      }),
  })
  .meta({ description: 'Content of the body of an authorisation confirmation request\n' })

export type AuthorisationConfirmationSchema = z.infer<typeof AuthorisationConfirmationSchema>

export const PsuMessageTextSchema = z
  .string()
  .max(500)
  .meta({ description: 'Text to be displayed to the PSU.' })

export type PsuMessageTextSchema = z.infer<typeof PsuMessageTextSchema>

export const ScaStatusAuthorisationConfirmationSchema = z
  .enum(['finalised', 'failed'])
  .meta({
    description:
      "This data element is containing information about the status of the SCA method in an authorisation confirmation response. \n\nThe following codes are defined for this data type.\n\n  * 'finalised': if the transaction authorisation and confirmation was successfule.\n  * 'failed': if the transaction authorisation or confirmation was not successful.\n",
  })

export type ScaStatusAuthorisationConfirmationSchema = z.infer<
  typeof ScaStatusAuthorisationConfirmationSchema
>

export const AuthorisationConfirmationResponseSchema = z
  .object({
    _links: LinksAuthorisationConfirmationSchema,
    psuMessage: PsuMessageTextSchema.exactOptional(),
    scaStatus: ScaStatusAuthorisationConfirmationSchema,
  })
  .meta({ description: 'Body of the JSON response for an authorisation confirmation request.' })

export type AuthorisationConfirmationResponseSchema = z.infer<
  typeof AuthorisationConfirmationResponseSchema
>

export const AuthorisationIdSchema = z
  .string()
  .meta({ description: 'Resource identification of the related SCA.', examples: ['123auth456'] })

export type AuthorisationIdSchema = z.infer<typeof AuthorisationIdSchema>

export const AuthorisationsListSchema = z
  .array(AuthorisationIdSchema)
  .meta({ description: 'An array of all authorisationIds.' })

export type AuthorisationsListSchema = z.infer<typeof AuthorisationsListSchema>

export const AuthorisationsSchema = z
  .object({ authorisationIds: AuthorisationsListSchema })
  .meta({ description: 'An array of all authorisationIds.' })

export type AuthorisationsSchema = z.infer<typeof AuthorisationsSchema>

export const AuthorizationSchema = z
  .string()
  .meta({ description: 'Authorization by OAuth2 based Protocol.\n' })

export type AuthorizationSchema = z.infer<typeof AuthorizationSchema>

export const BasketIdSchema = z
  .string()
  .meta({
    description: 'Resource identification of the generated signing basket resource.',
    examples: ['1234-basket-567'],
  })

export type BasketIdSchema = z.infer<typeof BasketIdSchema>

export const BatchBookingPreferredSchema = z
  .boolean()
  .meta({
    description:
      "If this element equals 'true', the PSU prefers only one booking entry.\nIf this element equals 'false', the PSU prefers individual booking of all contained individual transactions.\n\nThe ASPSP will follow this preference according to contracts agreed on with the PSU.\n",
    examples: [false],
  })

export type BatchBookingPreferredSchema = z.infer<typeof BatchBookingPreferredSchema>

export const ChargeBearerSchema = z
  .enum(['DEBT', 'CRED', 'SHAR', 'SLEV'])
  .meta({ description: 'Charge Bearer. ChargeBearerType1Code from ISO20022.' })

export type ChargeBearerSchema = z.infer<typeof ChargeBearerSchema>

export const PostalAddress6CHSchema = z
  .object({
    addressLine1: z.string().max(70).exactOptional(),
    addressLine2: z.string().max(70).exactOptional(),
    buildingNumber: z.string().max(16).exactOptional(),
    country: CountryCodeSchema.exactOptional(),
    postCode: z.string().max(16).exactOptional(),
    streetName: z.string().max(70).exactOptional(),
    townName: z.string().max(35).exactOptional(),
  })
  .meta({
    description:
      'as in ISO pain.001.001.03.ch.02 PostalAddress6\nIf possible structured. Simultaneous use of the structured elements <StrtNm>/ <BldgNb>/<PstCd>/<TwnNm> and the unstructured element <AdrLine> is not permitted.\nas in ISO pain.001.001.03.ch.02 PostalAddress6-CH\n',
  })

export type PostalAddress6CHSchema = z.infer<typeof PostalAddress6CHSchema>

export const InstitutionalIdentification2Schema = z
  .object({
    clearingSystemIdCode: z.string().min(1).max(5),
    clearingSystemMemberId: z.string().max(35),
  })
  .meta({
    description:
      'Institiutional identification of a bank (Clearing System Member ID)\nadapted from ISO pain.001.001.03.ch.02 ClearingSystemMemberIdentification2\n',
  })

export type InstitutionalIdentification2Schema = z.infer<typeof InstitutionalIdentification2Schema>

export const CreditorAgent7CHSchema = z
  .object({
    address: PostalAddress6CHSchema.exactOptional(),
    bic: BicfiSchema.exactOptional(),
    iid: InstitutionalIdentification2Schema.exactOptional(),
    name: z.string().max(35).exactOptional(),
  })
  .meta({
    description:
      'Reference to an creditorAgent by either\n  * BIC, of the creditor bank, or\n  * IID, of the creditor bank, or\n  * IID and optional name and address of the creditor bank or\n  * Name and address of the creditor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH\n',
  })

export type CreditorAgent7CHSchema = z.infer<typeof CreditorAgent7CHSchema>

export const CreditorAgentNameSchema = z
  .string()
  .max(35)
  .meta({ description: 'Creditor agent name.', examples: ['Creditor Id 1234'] })

export type CreditorAgentNameSchema = z.infer<typeof CreditorAgentNameSchema>

export const CreditorNameAndAddressSchema = z
  .string()
  .max(140)
  .meta({
    description: 'Creditor Name and Address in a free text field.',
    examples: ['Max Masters, Main Street 1, 12345 City, Example Country'],
  })

export type CreditorNameAndAddressSchema = z.infer<typeof CreditorNameAndAddressSchema>

export const DebtorIdSchema = z
  .string()
  .max(35)
  .meta({ description: 'Debtor Id.', examples: ['Debtor Id 1234'] })

export type DebtorIdSchema = z.infer<typeof DebtorIdSchema>

export const ExchangeRateInformation1Schema = z
  .object({
    contractIdentification: z.string().max(35).exactOptional(),
    exchangeRate: z.string().exactOptional(),
    rateType: z.enum(['SPOT', 'SALE', 'AGRD']).exactOptional(),
  })
  .meta({ description: 'as in ISO pain.001.001.03.ch.02 ExchangeRateInformation1' })

export type ExchangeRateInformation1Schema = z.infer<typeof ExchangeRateInformation1Schema>

export const ExternalServiceLevel1CodeSchema = z
  .enum(['SEPA', 'PRPT', 'SDVA', 'URGP'])
  .meta({
    description:
      'Specifies the external service level code in the format of character string with a maximum length of 4 characters.',
  })

export type ExternalServiceLevel1CodeSchema = z.infer<typeof ExternalServiceLevel1CodeSchema>

export const PaymentInitiationBulkElementJsonSchema = z
  .object({
    chargeBearer: ChargeBearerSchema.exactOptional(),
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: AddressSchema.exactOptional(),
    creditorAgent: CreditorAgent7CHSchema.exactOptional(),
    creditorAgentName: CreditorAgentNameSchema.exactOptional(),
    creditorId: CreditorIdSchema.exactOptional(),
    creditorName: CreditorNameSchema,
    creditorNameAndAddress: CreditorNameAndAddressSchema.exactOptional(),
    debtorId: DebtorIdSchema.exactOptional(),
    debtorName: DebtorNameSchema,
    endToEndIdentification: z.string().max(35),
    equivalentAmount: AmountSchema.exactOptional(),
    exchangeRateInformation: ExchangeRateInformation1Schema.exactOptional(),
    instructedAmount: AmountSchema.exactOptional(),
    intermediaryAgent: BicfiSchema.exactOptional(),
    purposeCode: PurposeCodeSchema.exactOptional(),
    remittanceInformationStructured: RemittanceInformationStructuredSchema.exactOptional(),
    remittanceInformationUnstructured: RemittanceInformationUnstructuredSchema.exactOptional(),
    serviceLevel: ExternalServiceLevel1CodeSchema.exactOptional(),
    transactionCurrency: CurrencyCodeSchema.exactOptional(),
    ultimateCreditor: UltimateCreditorSchema.exactOptional(),
    ultimateDebtor: UltimateDebtorSchema.exactOptional(),
  })
  .meta({
    description:
      'Generic body for a bulk payment initation entry.\n\nThe bulk entry type is a type which follows the JSON formats for the supported products for single payments\nexcluding the data elements (if supported):\n  * debtorAccount\n  * requestedExecutionDate,\n  * requestedExecutionTime.\nThese data elements may not be contained in any bulk entry.\n\nThis data object can be used to represent valid bulk payment initiations entry for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
  })

export type PaymentInitiationBulkElementJsonSchema = z.infer<
  typeof PaymentInitiationBulkElementJsonSchema
>

export const TransactionStatusSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "The transaction status is filled with codes of the ISO 20022 data table:\n- 'ACCC': 'AcceptedSettlementCompleted' -\n  Settlement on the creditor's account has been completed.\n- 'ACCP': 'AcceptedCustomerProfile' -\n  Preceding check of technical validation was successful.\n  Customer profile check was also successful.\n- 'ACSC': 'AcceptedSettlementCompleted' -\n  Settlement on the debtoro?=s account has been completed.\n\n  **Usage:** this can be used by the first agent to report to the debtor that the transaction has been completed.\n\n  **Warning:** this status is provided for transaction status reasons, not for financial information.\n  It can only be used after bilateral agreement.\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'ACWP': 'AcceptedWithoutPosting' -\n  Payment instruction included in the credit transfer is accepted without being posted to the creditor customero?=s account.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'PDNG': 'Pending' -\n  Payment initiation or individual transaction included in the payment initiation is pending.\n  Further checks and status update will be performed.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n- 'CANC': 'Cancelled'\n  Payment initiation has been cancelled before execution\n  Remark: This codeis accepted as new code by ISO20022.\n- 'ACFC': 'AcceptedFundsChecked' -\n  Preceding check of technical validation and customer profile was successful and an automatic funds check was positive .\n  Remark: This code is accepted as new code by ISO20022.\n- 'PATC': 'PartiallyAcceptedTechnical'\n  Correct The payment initiation needs multiple authentications, where some but not yet all have been performed. Syntactical and semantical validations are successful.\n  Remark: This code is accepted as new code by ISO20022.\n- 'PART': 'PartiallyAccepted' -\n  A number of transactions have been accepted, whereas another number of transactions have not yet achieved 'accepted' status.\n  Remark: This code may be used only in case of bulk payments. It is only used in a situation where all mandated authorisations have been applied, but some payments have been rejected.\n",
    examples: ['ACCP'],
  })

export type TransactionStatusSchema = z.infer<typeof TransactionStatusSchema>

export const BulkPaymentInitiationWithStatusResponseSchema = z
  .object({
    acceptorTransactionDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    batchBookingPreferred: BatchBookingPreferredSchema.exactOptional(),
    debtorAccount: AccountReference16CHSchema,
    paymentInformationId: z.string().max(35).exactOptional(),
    payments: z
      .array(PaymentInitiationBulkElementJsonSchema)
      .meta({
        description:
          'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
      }),
    requestedExecutionDate: z.iso.date().exactOptional(),
    transactionStatus: TransactionStatusSchema.exactOptional(),
  })
  .meta({
    description:
      'Generic JSON response body consistion of the corresponding bulk payment initation JSON body together with an optional transaction status field.\n',
  })

export type BulkPaymentInitiationWithStatusResponseSchema = z.infer<
  typeof BulkPaymentInitiationWithStatusResponseSchema
>

export const DebtorAgent7CHSchema = z
  .object({
    bic: BicfiSchema.exactOptional(),
    iid: InstitutionalIdentification2Schema.exactOptional(),
  })
  .meta({
    description:
      'Reference to an debtorAgent by either\n  * BIC, of the debtor bank, or\n  * IID, of the debtor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH_BicOrClrId\n',
  })

export type DebtorAgent7CHSchema = z.infer<typeof DebtorAgent7CHSchema>

export const BulkPaymentInitiationJsonSchema = z
  .object({
    batchBookingPreferred: BatchBookingPreferredSchema.exactOptional(),
    debtorAccount: AccountReference16CHSchema,
    debtorAgent: DebtorAgent7CHSchema,
    payments: z
      .array(PaymentInitiationBulkElementJsonSchema)
      .meta({
        description:
          'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
      }),
    requestedExecutionDate: z.iso.date().exactOptional(),
    requestedExecutionTime: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    description:
      'Generic Body for a bulk payment initation via JSON.\n\npaymentInformationId is contained in code but commented since it is n.a.\nand not all ASPSP are able to support this field now.\nIn a later version the field will be mandatory.\n',
  })

export type BulkPaymentInitiationJsonSchema = z.infer<typeof BulkPaymentInitiationJsonSchema>

export const Camt052Schema = z.string().meta({ description: 'camt.052 XML message.\n' })

export type Camt052Schema = z.infer<typeof Camt052Schema>

export const Camt053Schema = z
  .string()
  .meta({
    description: 'camt.053 XML message.\n',
    examples: [{ $ref: '#/components/examples/camt.053_simple_xml' }],
  })

export type Camt053Schema = z.infer<typeof Camt053Schema>

export const Camt054Schema = z.string().meta({ description: 'camt.054 XML message.\n' })

export type Camt054Schema = z.infer<typeof Camt054Schema>

export const CardAcceptorPhoneSchema = z
  .string()
  .regex(/\+[0-9]{1,3}\-[0-9()+\-]{1,30}/)
  .meta({
    description:
      'Merchant phone number\nIt consists of a "+" followed by the country code (from 1 to 3 characters) then a "-" and finally, any\ncombination of numbers, "(", ")", "+" and "-" (up to 30 characters).\npattern according to ISO20022 \\+[0-9]{1,3}-[0-9()+\\-]{1,30}\n',
  })

export type CardAcceptorPhoneSchema = z.infer<typeof CardAcceptorPhoneSchema>

export const DebitAccountingSchema = z
  .boolean()
  .meta({
    description:
      'If true, the amounts of debits on the reports are quoted positive with the related consequence for balances.\nIf false, the amount of debits on the reports are quoted negative.\n',
  })

export type DebitAccountingSchema = z.infer<typeof DebitAccountingSchema>

export const MaskedPanSchema = z
  .string()
  .max(35)
  .meta({ description: 'Masked Primary Account Number.\n', examples: ['123456xxxxxx1234'] })

export type MaskedPanSchema = z.infer<typeof MaskedPanSchema>

export const CardAccountDetailsSchema = z
  .object({
    _links: LinksAccountDetailsSchema.exactOptional(),
    balances: BalanceListSchema.exactOptional(),
    creditLimit: AmountSchema.exactOptional(),
    currency: CurrencyCodeSchema,
    debitAccounting: DebitAccountingSchema.exactOptional(),
    details: z
      .string()
      .max(500)
      .meta({
        description:
          'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
      })
      .exactOptional(),
    displayName: DisplayNameSchema.exactOptional(),
    maskedPan: MaskedPanSchema,
    name: z
      .string()
      .max(70)
      .meta({
        description:
          'Name of the account, as assigned by the ASPSP, \nin agreement with the account owner in order to provide an additional means of identification of the account.\n',
      })
      .exactOptional(),
    ownerName: OwnerNameSchema.exactOptional(),
    product: z
      .string()
      .max(35)
      .meta({ description: 'Product Name of the Bank for this account, proprietary definition.\n' })
      .exactOptional(),
    resourceId: z
      .string()
      .meta({
        description:
          'This is the data element to be used in the path when retrieving data from a dedicated account.\nThis shall be filled, if addressable resource are created by the ASPSP on the /card-accounts endpoint.\n',
      })
      .exactOptional(),
    status: AccountStatusSchema.exactOptional(),
    usage: z
      .enum(['PRIV', 'ORGA'])
      .meta({
        description:
          'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Card account details.\n' })

export type CardAccountDetailsSchema = z.infer<typeof CardAccountDetailsSchema>

export const CardAccountListSchema = z
  .object({ cardAccounts: z.array(CardAccountDetailsSchema) })
  .meta({ description: 'List of card accounts with details.\n' })

export type CardAccountListSchema = z.infer<typeof CardAccountListSchema>

export const CardTransactionIdSchema = z
  .string()
  .max(35)
  .meta({ description: 'Unique end to end identity.' })

export type CardTransactionIdSchema = z.infer<typeof CardTransactionIdSchema>

export const MerchantCategoryCodeSchema = z
  .string()
  .length(4)
  .meta({ description: 'Merchant category code.' })

export type MerchantCategoryCodeSchema = z.infer<typeof MerchantCategoryCodeSchema>

export const TerminalIdSchema = z
  .string()
  .max(35)
  .meta({ description: 'Identification of the Terminal, where the card has been used.' })

export type TerminalIdSchema = z.infer<typeof TerminalIdSchema>

export const TransactionDateSchema = z.iso
  .date()
  .meta({ description: 'Date of the actual card transaction.' })

export type TransactionDateSchema = z.infer<typeof TransactionDateSchema>

export const CardTransactionSchema = z
  .object({
    acceptorTransactionDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of the actual card transaction within the acceptance system',
      })
      .exactOptional(),
    bookingDate: BookingDateSchema.exactOptional(),
    cardAcceptorAddress: AddressSchema.exactOptional(),
    cardAcceptorId: z.string().max(35).exactOptional(),
    cardAcceptorPhone: CardAcceptorPhoneSchema.exactOptional(),
    cardTransactionId: CardTransactionIdSchema.exactOptional(),
    currencyExchange: ReportExchangeRateListSchema.exactOptional(),
    invoiced: z.boolean().exactOptional(),
    markupFee: AmountSchema.exactOptional(),
    markupFeePercentage: z
      .string()
      .meta({ examples: ['0.3'] })
      .exactOptional(),
    maskedPAN: MaskedPanSchema.exactOptional(),
    merchantCategoryCode: MerchantCategoryCodeSchema.exactOptional(),
    originalAmount: AmountSchema.exactOptional(),
    proprietaryBankTransactionCode: ProprietaryBankTransactionCodeSchema.exactOptional(),
    terminalId: TerminalIdSchema.exactOptional(),
    transactionAmount: AmountSchema,
    transactionDate: TransactionDateSchema.exactOptional(),
    transactionDetails: z.string().max(140).exactOptional(),
  })
  .meta({ description: 'Card transaction information.' })

export type CardTransactionSchema = z.infer<typeof CardTransactionSchema>

export const CardTransactionListSchema = z
  .array(CardTransactionSchema)
  .meta({ description: 'Array of transaction details.' })

export type CardTransactionListSchema = z.infer<typeof CardTransactionListSchema>

export const CardAccountReportSchema = z
  .object({
    _links: LinksCardAccountReportSchema,
    booked: CardTransactionListSchema,
    pending: CardTransactionListSchema.exactOptional(),
  })
  .meta({
    description:
      'JSON based card account report.\n\nThis card account report contains transactions resulting from the query parameters.\n',
  })

export type CardAccountReportSchema = z.infer<typeof CardAccountReportSchema>

export const CardAccountsTransactionsResponse200Schema = z
  .object({
    _links: LinksDownloadSchema.exactOptional(),
    balances: BalanceListSchema.exactOptional(),
    cardAccount: AccountReference16CHSchema.exactOptional(),
    cardTransactions: CardAccountReportSchema.exactOptional(),
    debitAccounting: DebitAccountingSchema.exactOptional(),
  })
  .meta({
    description:
      'Body of the JSON response for a successful read card account transaction list request.\nThis card account report contains transactions resulting from the query parameters.\n',
  })

export type CardAccountsTransactionsResponse200Schema = z.infer<
  typeof CardAccountsTransactionsResponse200Schema
>

export const ChallengeDataSchema = z
  .object({
    additionalInformation: z
      .string()
      .meta({
        description:
          'Additional explanation for the PSU to explain\ne.g. fallback mechanism for the chosen SCA method.\nThe TPP is obliged to show this to the PSU.\n',
      })
      .exactOptional(),
    data: z
      .array(z.string())
      .meta({ description: 'A collection of strings as challenge data.' })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'PNG data (max. 512 kilobyte) to be displayed to the PSU,\nBase64 encoding, cp. [RFC4648].\nThis attribute is used only, when PHOTO_OTP or CHIP_OTP\nis the selected SCA method.\n',
      })
      .exactOptional(),
    imageLink: z
      .string()
      .meta({
        description: 'A link where the ASPSP will provides the challenge image for the TPP.',
      })
      .exactOptional(),
    otpFormat: z
      .enum(['characters', 'integer'])
      .meta({
        description:
          'The format type of the OTP to be typed in. The admitted values are "characters" or "integer".',
      })
      .exactOptional(),
    otpMaxLength: z
      .int()
      .meta({ description: 'The maximal length for the OTP to be typed in by the PSU.' })
      .exactOptional(),
  })
  .meta({
    description:
      "It is contained in addition to the data element 'chosenScaMethod' if challenge data is needed for SCA.\nIn rare cases this attribute is also used in the context of the 'startAuthorisationWithPsuAuthentication' link.\n",
  })

export type ChallengeDataSchema = z.infer<typeof ChallengeDataSchema>

export const ChosenScaMethodSchema = AuthenticationObjectSchema

export type ChosenScaMethodSchema = z.infer<typeof ChosenScaMethodSchema>

export const CombinedServiceIndicatorSchema = z
  .boolean()
  .meta({
    description:
      'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
    examples: [false],
  })

export type CombinedServiceIndicatorSchema = z.infer<typeof CombinedServiceIndicatorSchema>

export const ConfirmationOfFundsSchema = z
  .object({
    account: AccountReference16CHSchema,
    cardNumber: z
      .string()
      .max(35)
      .meta({
        description:
          'Card Number of the card issued by the PIISP.\nShould be delivered if available.\n',
      })
      .exactOptional(),
    instructedAmount: AmountSchema,
    payee: z.string().max(70).meta({ description: 'Name payee.' }).exactOptional(),
  })
  .meta({
    description:
      'JSON Request body for the "Confirmation of funds service".\n\n<table> \n<tr> \n  <td>cardNumber</td> \n  <td>String </td>\n  <td>Optional</td>\n  <td>Card Number of the card issued by the PIISP. Should be delivered if available.</td>\n</tr>\n<tr>\n  <td>account</td>\n  <td> Account Reference</td>\n  <td>Mandatory</td>\n  <td>PSU\'s account number.</td>\n</tr>\n<tr>\n  <td>payee</td>\n  <td>Max70Text</td>\n  <td>Optional</td>\n  <td>The merchant where the card is accepted as an information to the PSU.</td>\n</tr>\n<tr>\n  <td>instructedAmount</td>\n  <td>Amount</td>\n  <td>Mandatory</td>\n  <td>Transaction amount to be checked within the funds check mechanism.</td>\n</tr>\n</table>\n',
  })

export type ConfirmationOfFundsSchema = z.infer<typeof ConfirmationOfFundsSchema>

export const ConsentIdSchema = z
  .string()
  .meta({
    description:
      'ID of the corresponding consent object as returned by an account information consent request.\n',
  })

export type ConsentIdSchema = z.infer<typeof ConsentIdSchema>

export const ConsentIdListSchema = z
  .array(ConsentIdSchema)
  .min(1)
  .meta({ description: 'A list of consentIds.' })

export type ConsentIdListSchema = z.infer<typeof ConsentIdListSchema>

export const ConsentStatusSchema = z
  .enum([
    'received',
    'rejected',
    'valid',
    'revokedByPsu',
    'expired',
    'terminatedByTpp',
    'partiallyAuthorised',
  ])
  .meta({
    description:
      "This is the overall lifecycle status of the consent.\n\nValid values are:\n  - 'received': The consent data have been received and are technically correct.\n    The data is not authorised yet.\n  - 'rejected': The consent data have been rejected e.g. since no successful authorisation has taken place.\n  - 'valid': The consent is accepted and valid for GET account data calls and others as specified in the consent object.\n  - 'revokedByPsu': The consent has been revoked by the PSU towards the ASPSP.\n  - 'expired': The consent expired.\n  - 'terminatedByTpp': The corresponding TPP has terminated the consent by applying the DELETE method to the consent resource.\n  - 'partiallyAuthorised': The consent is due to a multi-level authorisation, some but not all mandated authorisations have been performed yet.\n\nThe ASPSP might add further codes. These codes then shall be contained in the ASPSP's documentation of the XS2A interface \nand has to be added to this API definition as well.\n",
  })

export type ConsentStatusSchema = z.infer<typeof ConsentStatusSchema>

export const FrequencyPerDaySchema = z
  .int()
  .min(1)
  .meta({
    description:
      'This field indicates the requested maximum frequency for an access without PSU involvement per day.\nFor a one-off access, this attribute is set to "1".\n\nThe frequency needs to be greater equal to one.\n\nIf not otherwise agreed bilaterally between TPP and ASPSP, the frequency is less equal to 4.\n',
    examples: [4],
  })

export type FrequencyPerDaySchema = z.infer<typeof FrequencyPerDaySchema>

export const LastActionDateSchema = z.iso
  .date()
  .meta({
    description:
      'This date is containing the date of the last action on the consent object either through\nthe XS2A interface or the PSU/ASPSP interface having an impact on the status.\n',
    examples: ['2018-07-01'],
  })

export type LastActionDateSchema = z.infer<typeof LastActionDateSchema>

export const RecurringIndicatorSchema = z
  .boolean()
  .meta({
    description:
      '"true", if the consent is for recurring access to the account data.\n\n"false", if the consent is for one access to the account data.\n',
    examples: [false],
  })

export type RecurringIndicatorSchema = z.infer<typeof RecurringIndicatorSchema>

export const ValidUntilSchema = z.iso
  .date()
  .meta({
    description:
      'This parameter is defining a valid until date (including the mentioned date) for the requested consent. \nThe content is the local ASPSP date in ISO-Date format, e.g. 2017-10-30.\n\nFuture dates might get adjusted by ASPSP. \n\nIf a maximal available date is requested, a date in far future is to be used: "9999-12-31". \n\nIn both cases the consent object to be retrieved by the get consent request will contain the adjusted date.\n',
    examples: ['2020-12-31'],
  })

export type ValidUntilSchema = z.infer<typeof ValidUntilSchema>

export const ConsentInformationResponse200JsonSchema = z
  .object({
    _links: LinksGetConsentSchema.exactOptional(),
    access: AccountAccessSchema,
    consentStatus: ConsentStatusSchema,
    frequencyPerDay: FrequencyPerDaySchema,
    lastActionDate: LastActionDateSchema,
    recurringIndicator: RecurringIndicatorSchema,
    validUntil: ValidUntilSchema,
  })
  .meta({ description: 'Body of the JSON response for a successfull get consent request.' })

export type ConsentInformationResponse200JsonSchema = z.infer<
  typeof ConsentInformationResponse200JsonSchema
>

export const ConsentStatusResponse200Schema = z
  .object({ consentStatus: ConsentStatusSchema, psuMessage: PsuMessageTextSchema.exactOptional() })
  .meta({
    description: 'Body of the JSON response for a successful get status request for a consent.',
  })

export type ConsentStatusResponse200Schema = z.infer<typeof ConsentStatusResponse200Schema>

export const ConsentsSchema = z
  .object({
    access: AccountAccessSchema,
    combinedServiceIndicator: z
      .boolean()
      .meta({
        description:
          'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
        examples: [false],
      }),
    frequencyPerDay: FrequencyPerDaySchema,
    recurringIndicator: RecurringIndicatorSchema,
    validUntil: ValidUntilSchema,
  })
  .meta({ description: 'Content of the body of a consent request.\n' })

export type ConsentsSchema = z.infer<typeof ConsentsSchema>

export const ScaMethodsSchema = z
  .array(AuthenticationObjectSchema)
  .meta({
    description:
      "This data element might be contained, if SCA is required and if the PSU has a choice between different\nauthentication methods.\n\nDepending on the risk management of the ASPSP this choice might be offered before or after the PSU\nhas been identified with the first relevant factor, or if an access token is transported.\n\nIf this data element is contained, then there is also a hyperlink of type 'startAuthorisationWithAuthenticationMethodSelection'\ncontained in the response body.\n\nThese methods shall be presented towards the PSU for selection by the TPP.\n",
  })

export type ScaMethodsSchema = z.infer<typeof ScaMethodsSchema>

export const ConsentsResponse201Schema = z
  .object({
    _links: LinksConsentsSchema,
    challengeData: ChallengeDataSchema.exactOptional(),
    chosenScaMethod: AuthenticationObjectSchema.exactOptional(),
    consentId: ConsentIdSchema,
    consentStatus: ConsentStatusSchema,
    psuMessage: PsuMessageTextSchema.exactOptional(),
    scaMethods: ScaMethodsSchema.exactOptional(),
  })
  .meta({ description: 'Body of the JSON response for a successful consent request.' })

export type ConsentsResponse201Schema = z.infer<typeof ConsentsResponse201Schema>

export const FundsAvailableSchema = z
  .boolean()
  .meta({
    description:
      'Equals true if sufficient funds are available at the time of the request, false otherwise.\n\nThis datalemenet is allways contained in a confirmation of funds response.\n\nThis data element is contained in a payment status response, \nif supported by the ASPSP, if a funds check has been performed and \nif the transactionStatus is "ACTC", "ACWC" or "ACCP".\n',
  })

export type FundsAvailableSchema = z.infer<typeof FundsAvailableSchema>

export const Mt940Schema = z
  .string()
  .meta({ description: 'Data MT940 format in a text structure.\n' })

export type Mt940Schema = z.infer<typeof Mt940Schema>

export const Mt942Schema = z
  .string()
  .meta({ description: 'Data MT942 format in a text structure.\n' })

export type Mt942Schema = z.infer<typeof Mt942Schema>

export const PanSchema = z
  .string()
  .max(35)
  .meta({
    description: 'Primary Account Number according to ISO/IEC 7812.\n',
    examples: ['5409050000000000'],
  })

export type PanSchema = z.infer<typeof PanSchema>

export const PaymentIdSchema = z
  .string()
  .meta({
    description: 'Resource identification of the generated payment initiation resource.',
    examples: ['1234-wertiq-983'],
  })

export type PaymentIdSchema = z.infer<typeof PaymentIdSchema>

export const PaymentIdListSchema = z
  .array(PaymentIdSchema)
  .min(1)
  .meta({ description: 'A list of paymentIds.' })

export type PaymentIdListSchema = z.infer<typeof PaymentIdListSchema>

export const TppMessage2XXSchema = z.object({
  category: TppMessageCategorySchema,
  code: MessageCode2XXSchema,
  path: z.string().exactOptional(),
  text: TppMessageTextSchema.exactOptional(),
})

export type TppMessage2XXSchema = z.infer<typeof TppMessage2XXSchema>

export const TransactionFeeIndicatorSchema = z
  .boolean()
  .meta({
    description:
      "If equals 'true', the transaction will involve specific transaction cost as shown by the ASPSP in\ntheir public price list or as agreed between ASPSP and PSU.\nIf equals 'false', the transaction will not involve additional specific transaction costs to the PSU unless the fee amount is given specifically in the data elements transactionFees and/or currencyConversionFees.\nIf this data element is not used, there is no information about transaction fees unless the fee amount is given explicitly in the data element transactionFees and/or currencyConversionFees.\n",
  })

export type TransactionFeeIndicatorSchema = z.infer<typeof TransactionFeeIndicatorSchema>

export const PaymentInitationRequestResponse201Schema = z
  .object({
    _links: LinksPaymentInitiationSchema,
    challengeData: ChallengeDataSchema.exactOptional(),
    chosenScaMethod: AuthenticationObjectSchema.exactOptional(),
    currencyConversionFee: AmountSchema.exactOptional(),
    estimatedInterbankSettlementAmount: AmountSchema.exactOptional(),
    estimatedTotalAmount: AmountSchema.exactOptional(),
    paymentId: PaymentIdSchema,
    psuMessage: PsuMessageTextSchema.exactOptional(),
    scaMethods: ScaMethodsSchema.exactOptional(),
    tppMessages: z.array(TppMessage2XXSchema).exactOptional(),
    transactionFeeIndicator: TransactionFeeIndicatorSchema.exactOptional(),
    transactionFees: AmountSchema.exactOptional(),
    transactionStatus: TransactionStatusSchema,
  })
  .meta({ description: 'Body of the response for a successful payment initiation request.' })

export type PaymentInitationRequestResponse201Schema = z.infer<
  typeof PaymentInitationRequestResponse201Schema
>

export const PaymentInitiationCancelResponse202Schema = z
  .object({
    _links: LinksPaymentInitiationCancelSchema.exactOptional(),
    challengeData: ChallengeDataSchema.exactOptional(),
    chosenScaMethod: AuthenticationObjectSchema.exactOptional(),
    scaMethods: ScaMethodsSchema.exactOptional(),
    transactionStatus: TransactionStatusSchema,
  })
  .meta({ description: 'Body of the response for a successful cancel payment request.' })

export type PaymentInitiationCancelResponse202Schema = z.infer<
  typeof PaymentInitiationCancelResponse202Schema
>

export const PaymentInitiationCrossBorderPain001Schema = z
  .string()
  .meta({
    description:
      'A pain.001 structure corresponding to the cross-border schema.\n\nFor cross-border payments only community wide pain.001 schemes do exist.\n',
  })

export type PaymentInitiationCrossBorderPain001Schema = z.infer<
  typeof PaymentInitiationCrossBorderPain001Schema
>

export const PaymentInitiationSctInstPain001Schema = z
  .string()
  .meta({ description: 'A pain.001 structure corresponding to the SCT INST schema.\n' })

export type PaymentInitiationSctInstPain001Schema = z.infer<
  typeof PaymentInitiationSctInstPain001Schema
>

export const PaymentInitiationSctPain001Schema = z
  .string()
  .meta({
    description:
      'A pain.001 structure corresponding to the SCT schema\n\nurn:iso:std:iso:20022:tech:xsd:pain.001.001.03\n',
    examples: [
      '<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.03"> <CstmrCdtTrfInitn> <GrpHdr> <MsgId>MIPI-123456789RI-123456789</MsgId> <CreDtTm>2017-02-14T20:23:34.000Z</CreDtTm> <NbOfTxs>1</NbOfTxs> <CtrlSum>123</CtrlSum> <InitgPty> <Nm>PaymentInitiator</Nm> <Id><OrgId><Othr><Id>DE10000000012</Id> <SchmeNm><Prptry>PISP</Prptry></SchmeNm></Othr></OrgId></Id> </InitgPty> </GrpHdr> <PmtInf> <PmtInfId>BIPI-123456789RI-123456789</PmtInfId> <PmtMtd>TRF</PmtMtd> <NbOfTxs>1</NbOfTxs> <CtrlSum>123</CtrlSum> <PmtTpInf><SvcLvl><Cd>SEPA</Cd></SvcLvl></PmtTpInf> <ReqdExctnDt>2017-02-15</ReqdExctnDt> <Dbtr><Nm>PSU Name</Nm></Dbtr> <DbtrAcct><Id><IBAN>DE87200500001234567890</IBAN></Id></DbtrAcct> <ChrgBr>SLEV</ChrgBr> <CdtTrfTxInf> <PmtId><EndToEndId>RI-123456789</EndToEndId></PmtId> <Amt><InstdAmt Ccy="EUR">123</InstdAmt></Amt> <Cdtr><Nm>Merchant123</Nm></Cdtr> <CdtrAcct><Id><IBAN> DE23100120020123456789</IBAN></Id></CdtrAcct> <RmtInf><Ustrd>Ref Number Merchant-123456</Ustrd></RmtInf> </CdtTrfTxInf> </PmtInf> </CstmrCdtTrfInitn> </Document>',
    ],
  })

export type PaymentInitiationSctPain001Schema = z.infer<typeof PaymentInitiationSctPain001Schema>

export const PaymentInitiationStatusResponse200JsonSchema = z
  .object({
    fundsAvailable: FundsAvailableSchema.exactOptional(),
    psuMessage: PsuMessageTextSchema.exactOptional(),
    transactionStatus: TransactionStatusSchema,
  })
  .meta({
    description:
      'Body of the response for a successful payment initiation status request in case of an JSON based endpoint.',
  })

export type PaymentInitiationStatusResponse200JsonSchema = z.infer<
  typeof PaymentInitiationStatusResponse200JsonSchema
>

export const PaymentInitiationStatusResponse200XmlSchema = z
  .string()
  .meta({
    description:
      'Body of the response for a successful payment initiation status request in case of an XML based endpoint.\n\nThe status is returned as a pain.002 structure.\n\nurn:iso:std:iso:20022:tech:xsd:pain.002.001.03\n\nThe chosen XML schema of the status request is following the XML schema definitions of the original pain.001 schema.\n',
  })

export type PaymentInitiationStatusResponse200XmlSchema = z.infer<
  typeof PaymentInitiationStatusResponse200XmlSchema
>

export const PaymentInitiationSwissSixPain001Schema = z
  .string()
  .meta({
    description:
      'A pain.001 structure corresponding to the swiss schema pain.001.001.03.ch.02.xsd\n',
  })

export type PaymentInitiationSwissSixPain001Schema = z.infer<
  typeof PaymentInitiationSwissSixPain001Schema
>

export const PaymentInitiationTarget2Pain001Schema = z
  .string()
  .meta({
    description:
      'A pain.001 structure corresponding to the target-2 schema.\n\nFor TARGET-2 payments only community wide pain.001 schemes do exist.\n',
  })

export type PaymentInitiationTarget2Pain001Schema = z.infer<
  typeof PaymentInitiationTarget2Pain001Schema
>

export const PaymentInitiationWithStatusResponseSchema = z
  .object({
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: AddressSchema.exactOptional(),
    creditorAgent: CreditorAgent7CHSchema.exactOptional(),
    creditorName: CreditorNameSchema,
    debtorAccount: AccountReference16CHSchema,
    endToEndIdentification: z.string().max(35).exactOptional(),
    instructedAmount: AmountSchema,
    purposeCode: PurposeCodeSchema.exactOptional(),
    remittanceInformationStructured: RemittanceInformationStructuredSchema.exactOptional(),
    remittanceInformationUnstructured: RemittanceInformationUnstructuredSchema.exactOptional(),
    remittanceInformationUnstructuredArray:
      RemittanceInformationUnstructuredArraySchema.exactOptional(),
    requestedExecutionDate: z.iso.date().exactOptional(),
    requestedExecutionTime: z.iso.datetime({ offset: true }).exactOptional(),
    transactionStatus: TransactionStatusSchema.exactOptional(),
    ultimateCreditor: UltimateCreditorSchema.exactOptional(),
    ultimateDebtor: UltimateDebtorSchema.exactOptional(),
  })
  .meta({
    description:
      'Generic JSON response body consistion of the corresponding payment initation JSON body together with an optional transaction status field.\n',
  })

export type PaymentInitiationWithStatusResponseSchema = z.infer<
  typeof PaymentInitiationWithStatusResponseSchema
>

export const PaymentInitiationJsonSchema = z
  .object({
    chargeBearer: ChargeBearerSchema.exactOptional(),
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: AddressSchema.exactOptional(),
    creditorAgent: CreditorAgent7CHSchema.exactOptional(),
    creditorAgentName: CreditorAgentNameSchema.exactOptional(),
    creditorId: CreditorIdSchema.exactOptional(),
    creditorName: CreditorNameSchema,
    creditorNameAndAddress: CreditorNameAndAddressSchema.exactOptional(),
    debtorAccount: AccountReference16CHSchema,
    debtorAgent: DebtorAgent7CHSchema.exactOptional(),
    debtorId: DebtorIdSchema.exactOptional(),
    debtorName: DebtorNameSchema,
    endToEndIdentification: z.string().max(35),
    equivalentAmount: AmountSchema.exactOptional(),
    exchangeRateInformation: ExchangeRateInformation1Schema.exactOptional(),
    instructedAmount: AmountSchema.exactOptional(),
    intermediaryAgent: BicfiSchema.exactOptional(),
    purposeCode: PurposeCodeSchema.exactOptional(),
    remittanceInformationStructured: RemittanceInformationStructuredSchema.exactOptional(),
    remittanceInformationUnstructured: RemittanceInformationUnstructuredSchema.exactOptional(),
    requestedExecutionDate: z.iso.date(),
    serviceLevel: ExternalServiceLevel1CodeSchema.exactOptional(),
    transactionCurrency: CurrencyCodeSchema.exactOptional(),
    ultimateCreditor: UltimateCreditorSchema.exactOptional(),
    ultimateDebtor: UltimateDebtorSchema.exactOptional(),
  })
  .meta({
    description:
      'Generic Body for a payment initation via JSON.\n\nThis generic JSON body can be used to represent valid payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) transactionCurrency is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
  })

export type PaymentInitiationJsonSchema = z.infer<typeof PaymentInitiationJsonSchema>

export const PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema = z
  .object({
    dayOfExecution: DayOfExecutionSchema.exactOptional(),
    endDate: EndDateSchema.exactOptional(),
    executionRule: ExecutionRuleSchema.exactOptional(),
    frequency: FrequencyCodeSchema,
    startDate: StartDateSchema,
  })
  .meta({
    description:
      'The body part 2 of a periodic payment initation request containes the execution related informations\nof the periodic payment.\n',
  })

export type PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema = z.infer<
  typeof PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema
>

export const PeriodicPaymentInitiationMultipartBodySchema = z
  .object({
    json_standingorderType:
      PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema.exactOptional(),
    xml_sct: z
      .xor([
        PaymentInitiationSctPain001Schema,
        PaymentInitiationSctInstPain001Schema,
        PaymentInitiationTarget2Pain001Schema,
        PaymentInitiationCrossBorderPain001Schema,
        PaymentInitiationSwissSixPain001Schema,
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'The multipart message definition for the initiation of a periodic payment initiation \nwhere the information of the payment is contained in a pain.001 message (Part 1) and \nthe additional informations related to the periodic payment is an additional JSON message (Part 2).\n',
  })

export type PeriodicPaymentInitiationMultipartBodySchema = z.infer<
  typeof PeriodicPaymentInitiationMultipartBodySchema
>

export const PeriodicPaymentInitiationWithStatusResponseSchema = z
  .object({
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: AddressSchema.exactOptional(),
    creditorAgent: CreditorAgent7CHSchema.exactOptional(),
    creditorName: CreditorNameSchema,
    dayOfExecution: DayOfExecutionSchema.exactOptional(),
    debtorAccount: AccountReference16CHSchema,
    endDate: EndDateSchema.exactOptional(),
    endToEndIdentification: z.string().max(35).exactOptional(),
    executionRule: ExecutionRuleSchema.exactOptional(),
    frequency: FrequencyCodeSchema,
    instructedAmount: AmountSchema,
    purposeCode: PurposeCodeSchema.exactOptional(),
    remittanceInformationStructured: RemittanceInformationStructuredSchema.exactOptional(),
    remittanceInformationUnstructured: RemittanceInformationUnstructuredSchema.exactOptional(),
    remittanceInformationUnstructuredArray:
      RemittanceInformationUnstructuredArraySchema.exactOptional(),
    requestedExecutionDate: z.iso.date().exactOptional(),
    requestedExecutionTime: z.iso.datetime({ offset: true }).exactOptional(),
    startDate: StartDateSchema,
    transactionStatus: TransactionStatusSchema.exactOptional(),
    ultimateCreditor: UltimateCreditorSchema.exactOptional(),
    ultimateDebtor: UltimateDebtorSchema.exactOptional(),
  })
  .meta({
    description:
      'Generic JSON response body consistion of the corresponding periodic payment initation JSON body together with an optional transaction status field.\n',
  })

export type PeriodicPaymentInitiationWithStatusResponseSchema = z.infer<
  typeof PeriodicPaymentInitiationWithStatusResponseSchema
>

export const PeriodicPaymentInitiationJsonSchema = z
  .object({
    chargeBearer: ChargeBearerSchema.exactOptional(),
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: AddressSchema.exactOptional(),
    creditorAgent: CreditorAgent7CHSchema.exactOptional(),
    creditorAgentName: CreditorAgentNameSchema.exactOptional(),
    creditorId: CreditorIdSchema.exactOptional(),
    creditorName: CreditorNameSchema,
    creditorNameAndAddress: CreditorNameAndAddressSchema.exactOptional(),
    dayOfExecution: DayOfExecutionSchema.exactOptional(),
    debtorAccount: AccountReference16CHSchema,
    debtorAgent: DebtorAgent7CHSchema.exactOptional(),
    debtorId: DebtorIdSchema.exactOptional(),
    debtorName: DebtorNameSchema,
    endDate: EndDateSchema.exactOptional(),
    endToEndIdentification: z.string().max(35),
    equivalentAmount: AmountSchema.exactOptional(),
    exchangeRateInformation: ExchangeRateInformation1Schema.exactOptional(),
    executionRule: ExecutionRuleSchema.exactOptional(),
    frequency: FrequencyCodeSchema,
    instructedAmount: AmountSchema.exactOptional(),
    intermediaryAgent: BicfiSchema.exactOptional(),
    purposeCode: PurposeCodeSchema.exactOptional(),
    remittanceInformationStructured: RemittanceInformationStructuredSchema.exactOptional(),
    remittanceInformationUnstructured: RemittanceInformationUnstructuredSchema.exactOptional(),
    serviceLevel: ExternalServiceLevel1CodeSchema.exactOptional(),
    startDate: StartDateSchema,
    transactionCurrency: CurrencyCodeSchema.exactOptional(),
    ultimateCreditor: UltimateCreditorSchema.exactOptional(),
    ultimateDebtor: UltimateDebtorSchema.exactOptional(),
  })
  .meta({
    description:
      'Generic Body for a periodic payment initation via JSON.\n\nThis generic JSON body can be used to represent valid periodic payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n<tr><td>startDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>endDate</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>executionRule</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>frequency</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>dayOfExecution</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
  })

export type PeriodicPaymentInitiationJsonSchema = z.infer<
  typeof PeriodicPaymentInitiationJsonSchema
>

export const PsuDataSchema = z
  .looseObject({
    additionalEncryptedPassword: z
      .string()
      .meta({ description: 'Additional encrypted password.' })
      .exactOptional(),
    additionalPassword: z
      .string()
      .meta({ description: 'Additional password in plaintext.' })
      .exactOptional(),
    encryptedPassword: z.string().meta({ description: 'Encrypted password.' }).exactOptional(),
    password: z.string().meta({ description: 'Password.' }).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ description: 'PSU Data for Update PSU authentication.' })

export type PsuDataSchema = z.infer<typeof PsuDataSchema>

export const ReadAccountBalanceResponse200Schema = z
  .object({ account: AccountReference16CHSchema.exactOptional(), balances: BalanceListSchema })
  .meta({
    description: 'Body of the response for a successful read balance for an account request.',
  })

export type ReadAccountBalanceResponse200Schema = z.infer<
  typeof ReadAccountBalanceResponse200Schema
>

export const ReadCardAccountBalanceResponse200Schema = z
  .object({
    balances: BalanceListSchema,
    cardAccount: AccountReference16CHSchema.exactOptional(),
    debitAccounting: DebitAccountingSchema.exactOptional(),
  })
  .meta({
    description: 'Body of the response for a successful read balance for a card account request.',
  })

export type ReadCardAccountBalanceResponse200Schema = z.infer<
  typeof ReadCardAccountBalanceResponse200Schema
>

export const ScaAuthenticationDataSchema = z
  .string()
  .meta({
    description:
      'SCA authentication data, depending on the chosen authentication method.\nIf the data is binary, then it is base64 encoded.\n',
  })

export type ScaAuthenticationDataSchema = z.infer<typeof ScaAuthenticationDataSchema>

export const ScaStatusSchema = z
  .enum([
    'received',
    'psuIdentified',
    'psuAuthenticated',
    'scaMethodSelected',
    'started',
    'unconfirmed',
    'finalised',
    'failed',
    'exempted',
  ])
  .meta({
    description:
      "This data element is containing information about the status of the SCA method applied.\n\nThe following codes are defined for this data type.\n\n  * 'received':\n    An authorisation or cancellation-authorisation resource has been created successfully.\n  * 'psuIdentified':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified.\n  * 'psuAuthenticated':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified and authenticated e.g. by a password or by an access token.\n  * 'scaMethodSelected':\n    The PSU/TPP has selected the related SCA routine.\n    If the SCA method is chosen implicitly since only one SCA method is available,\n    then this is the first status to be reported instead of 'received'.\n  * 'unconfirmed':\n    SCA is technically successfully finalised by the PSU, but the authorisation resource needs a confirmation command by the TPP yet. \n  * 'started':\n    The addressed SCA routine has been started.\n  * 'finalised':\n    The SCA routine has been finalised successfully (including a potential confirmation command). \n    This is a final status of the authorisation resource.\n  * 'failed':\n    The SCA routine failed.\n    This is a final status of the authorisation resource.\n  * 'exempted':\n    SCA was exempted for the related transaction, the related authorisation is successful.\n    This is a final status of the authorisation resource.\n",
    examples: ['psuAuthenticated'],
  })

export type ScaStatusSchema = z.infer<typeof ScaStatusSchema>

export const TrustedBeneficiaryFlagSchema = z
  .boolean()
  .meta({
    description:
      'Additional Service: Trusted Benificiaries\nWithin this data element, the ASPSP might optionally communicate towards the TPP whether the creditor was part of the related trusted beneficiary list. \nThis attribute is only contained in case of a final scaStatus.\n',
    examples: [false],
  })

export type TrustedBeneficiaryFlagSchema = z.infer<typeof TrustedBeneficiaryFlagSchema>

export const ScaStatusResponseSchema = z
  .object({
    psuMessage: PsuMessageTextSchema.exactOptional(),
    scaStatus: ScaStatusSchema,
    trustedBeneficiaryFlag: TrustedBeneficiaryFlagSchema.exactOptional(),
  })
  .meta({ description: 'Body of the JSON response with SCA Status.' })

export type ScaStatusResponseSchema = z.infer<typeof ScaStatusResponseSchema>

export const SelectPsuAuthenticationMethodSchema = z
  .object({ authenticationMethodId: AuthenticationMethodIdSchema })
  .meta({ description: 'Content of the body of a Select PSU authentication method request\n' })

export type SelectPsuAuthenticationMethodSchema = z.infer<
  typeof SelectPsuAuthenticationMethodSchema
>

export const SelectPsuAuthenticationMethodResponseSchema = z
  .object({
    _links: LinksSelectPsuAuthenticationMethodSchema.exactOptional(),
    challengeData: ChallengeDataSchema.exactOptional(),
    chosenScaMethod: AuthenticationObjectSchema.exactOptional(),
    currencyConversionFees: AmountSchema.exactOptional(),
    estimatedInterbankSettlementAmount: AmountSchema.exactOptional(),
    estimatedTotalAmount: AmountSchema.exactOptional(),
    psuMessage: PsuMessageTextSchema.exactOptional(),
    scaStatus: ScaStatusSchema,
    transactionFees: AmountSchema.exactOptional(),
  })
  .meta({
    description:
      'Body of the JSON response for a successful select PSU authentication method request.',
  })

export type SelectPsuAuthenticationMethodResponseSchema = z.infer<
  typeof SelectPsuAuthenticationMethodResponseSchema
>

export const SigningBasketSchema = z
  .object({
    consentIds: ConsentIdListSchema.exactOptional(),
    paymentIds: PaymentIdListSchema.exactOptional(),
  })
  .meta({
    description:
      'JSON Body of a establish signing basket request.\nThe body shall contain at least one entry.\n',
  })

export type SigningBasketSchema = z.infer<typeof SigningBasketSchema>

export const TransactionStatusSBSSchema = z
  .enum(['ACSC', 'ACTC', 'PATC', 'RCVD', 'RJCT', 'CANC'])
  .meta({
    description:
      "The transaction status is filled with codes of the ISO 20022 data table.\nOnly the codes RCVD, PATC, ACTC, ACWC and RJCT are used:\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n",
    examples: ['RCVD'],
  })

export type TransactionStatusSBSSchema = z.infer<typeof TransactionStatusSBSSchema>

export const SigningBasketResponse200Schema = z
  .object({
    _links: LinksSigningBasketSchema.exactOptional(),
    consents: ConsentIdListSchema.exactOptional(),
    payments: PaymentIdListSchema.exactOptional(),
    transactionStatus: TransactionStatusSBSSchema,
  })
  .meta({
    description:
      "Body of the JSON response for a successful get signing basket request.\n\n  * 'payments': payment initiations which shall be authorised through this signing basket.\n  * 'consents': consent objects which shall be authorised through this signing basket.\n  * 'transactionStatus': Only the codes RCVD, ACTC, RJCT are used.\n  * '_links': The ASPSP might integrate hyperlinks to indicate next (authorisation) steps to be taken.\n",
  })

export type SigningBasketResponse200Schema = z.infer<typeof SigningBasketResponse200Schema>

export const SigningBasketResponse201Schema = z
  .object({
    _links: LinksSigningBasketSchema,
    basketId: BasketIdSchema,
    challengeData: ChallengeDataSchema.exactOptional(),
    chosenScaMethod: AuthenticationObjectSchema.exactOptional(),
    psuMessage: PsuMessageTextSchema.exactOptional(),
    scaMethods: ScaMethodsSchema.exactOptional(),
    tppMessages: z.array(TppMessage2XXSchema).exactOptional(),
    transactionStatus: TransactionStatusSBSSchema,
  })
  .meta({
    description: 'Body of the JSON response for a successful create signing basket request.',
  })

export type SigningBasketResponse201Schema = z.infer<typeof SigningBasketResponse201Schema>

export const SigningBasketStatusResponse200Schema = z.object({
  transactionStatus: TransactionStatusSBSSchema,
})

export type SigningBasketStatusResponse200Schema = z.infer<
  typeof SigningBasketStatusResponse200Schema
>

export const StartScaprocessResponseSchema = z
  .object({
    _links: LinksStartScaProcessSchema,
    authorisationId: AuthorisationIdSchema,
    challengeData: ChallengeDataSchema.exactOptional(),
    chosenScaMethod: AuthenticationObjectSchema.exactOptional(),
    psuMessage: PsuMessageTextSchema.exactOptional(),
    scaMethods: ScaMethodsSchema.exactOptional(),
    scaStatus: ScaStatusSchema,
  })
  .meta({ description: 'Body of the JSON response for a Start SCA authorisation request.' })

export type StartScaprocessResponseSchema = z.infer<typeof StartScaprocessResponseSchema>

export const TransactionAuthorisationSchema = z
  .object({ scaAuthenticationData: ScaAuthenticationDataSchema })
  .meta({ description: 'Content of the body of a transaction authorisation request\n' })

export type TransactionAuthorisationSchema = z.infer<typeof TransactionAuthorisationSchema>

export const TransactionDetailsBodySchema = z
  .object({ transactionDetails: TransactionsSchema })
  .meta({ description: 'Transaction details.' })

export type TransactionDetailsBodySchema = z.infer<typeof TransactionDetailsBodySchema>

export const TransactionsResponse200JsonSchema = z
  .object({
    _links: LinksDownloadSchema.exactOptional(),
    account: AccountReference16CHSchema.exactOptional(),
    balances: BalanceListSchema.exactOptional(),
    transactions: AccountReportSchema.exactOptional(),
  })
  .meta({
    description:
      'Body of the JSON response for a successful read transaction list request.\nThis account report contains transactions resulting from the query parameters.\n',
  })

export type TransactionsResponse200JsonSchema = z.infer<typeof TransactionsResponse200JsonSchema>

export const UpdatePsuAuthenticationSchema = z
  .object({ psuData: PsuDataSchema })
  .meta({
    description:
      'Content of the body of a Update PSU authentication request\n\nPassword subfield is used.\n',
  })

export type UpdatePsuAuthenticationSchema = z.infer<typeof UpdatePsuAuthenticationSchema>

export const UpdatePsuAuthenticationResponseSchema = z
  .object({
    _links: LinksUpdatePsuAuthenticationSchema.exactOptional(),
    authorisationId: AuthorisationIdSchema.exactOptional(),
    challengeData: ChallengeDataSchema.exactOptional(),
    chosenScaMethod: AuthenticationObjectSchema.exactOptional(),
    currencyConversionFees: AmountSchema.exactOptional(),
    estimatedInterbankSettlementAmount: AmountSchema.exactOptional(),
    estimatedTotalAmount: AmountSchema.exactOptional(),
    psuMessage: PsuMessageTextSchema.exactOptional(),
    scaMethods: ScaMethodsSchema.exactOptional(),
    scaStatus: ScaStatusSchema,
    transactionFees: AmountSchema.exactOptional(),
  })
  .meta({
    description: 'Body of the JSON response for a successful update PSU authentication request.',
  })

export type UpdatePsuAuthenticationResponseSchema = z.infer<
  typeof UpdatePsuAuthenticationResponseSchema
>

export const UpdatePsuIdenticationResponseSchema = z
  .object({
    _links: LinksUpdatePsuIdentificationSchema,
    currencyConversionFees: AmountSchema.exactOptional(),
    estimatedInterbankSettlementAmount: AmountSchema.exactOptional(),
    estimatedTotalAmount: AmountSchema.exactOptional(),
    psuMessage: PsuMessageTextSchema.exactOptional(),
    scaMethods: ScaMethodsSchema.exactOptional(),
    scaStatus: ScaStatusSchema,
    transactionFees: AmountSchema.exactOptional(),
  })
  .meta({
    description: 'Body of the JSON response for a successful update PSU identification request.',
  })

export type UpdatePsuIdenticationResponseSchema = z.infer<
  typeof UpdatePsuIdenticationResponseSchema
>

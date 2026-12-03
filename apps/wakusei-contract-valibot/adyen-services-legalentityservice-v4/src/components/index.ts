import * as v from 'valibot'

export const AULocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(9)),
    v.description('The bank account number, without separators or whitespace.'),
  ),
  bsbCode: v.pipe(
    v.pipe(v.string(), v.codePoints(6)),
    v.description(
      'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('auLocal'), 'auLocal'), v.description('**auLocal**')),
})

export type AULocalAccountIdentificationSchema = v.InferOutput<
  typeof AULocalAccountIdentificationSchema
>

export const AcceptTermsOfServiceRequestSchema = v.strictObject({
  acceptedBy: v.pipe(
    v.string(),
    v.description(
      'The legal entity ID of the user accepting the Terms of Service.\n\nFor organizations, this must be the individual legal entity ID of an authorized signatory for the organization.\n\nFor sole proprietorships, this must be the individual legal entity ID of the owner.\n\nFor individuals, this must be the individual legal entity id of either the individual, parent, or guardian.\n\n',
    ),
  ),
  ipAddress: v.optional(
    v.pipe(v.string(), v.description('The IP address of the user accepting the Terms of Service.')),
  ),
})

export type AcceptTermsOfServiceRequestSchema = v.InferOutput<
  typeof AcceptTermsOfServiceRequestSchema
>

export const AcceptTermsOfServiceResponseSchema = v.partial(
  v.strictObject({
    acceptedBy: v.pipe(
      v.string(),
      v.description('The unique identifier of the user that accepted the Terms of Service.'),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the Terms of Service acceptance.'),
    ),
    ipAddress: v.pipe(
      v.string(),
      v.description('The IP address of the user that accepted the Terms of Service.'),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
      ),
    ),
    termsOfServiceDocumentId: v.pipe(
      v.string(),
      v.description('The unique identifier of the Terms of Service document.'),
    ),
    type: v.pipe(
      v.picklist([
        'adyenAccount',
        'adyenCapital',
        'adyenCapitalCashAdvance',
        'adyenCard',
        'adyenChargeCard',
        'adyenForPlatformsAdvanced',
        'adyenForPlatformsManage',
        'adyenFranchisee',
        'adyenIssuing',
        'adyenPccr',
        'directDebit',
        'kycOnInvite',
      ]),
      v.description(
        'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      ),
    ),
  }),
)

export type AcceptTermsOfServiceResponseSchema = v.InferOutput<
  typeof AcceptTermsOfServiceResponseSchema
>

export const AdditionalBankIdentificationSchema = v.partial(
  v.strictObject({
    code: v.pipe(v.string(), v.description('The value of the additional bank identification.')),
    type: v.pipe(
      v.picklist(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber']),
      v.description(
        'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
      ),
    ),
  }),
)

export type AdditionalBankIdentificationSchema = v.InferOutput<
  typeof AdditionalBankIdentificationSchema
>

export const AddressSchema = v.strictObject({
  city: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the city. Required if `stateOrProvince` is provided.\n\nIf you specify the city, you must also send `postalCode` and `street`.\n\nThe city name must be at least 3 characters. If the city name contains only repeated characters, the minimum length is two characters. For example, Aa is accepted, but Aaaa is not.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      ),
    ),
  ),
  country: v.pipe(
    v.string(),
    v.description(
      'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
    ),
  ),
  postalCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The postal code. Required if `stateOrProvince` and/or `city` is provided.\n\nWhen using alphanumeric postal codes, all letters must be uppercase. For example, 1234 AB or SW1A 1AA.',
      ),
    ),
  ),
  stateOrProvince: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-letter ISO 3166-2 state or province code. For example, **CA** in the US. Required for Australia and New Zealand.\n\nIf you specify the state or province, you must also send `city`, `postalCode`, and `street`.',
      ),
    ),
  ),
  street: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the street, and the house or building number. Must be at least 3 characters. Required if `stateOrProvince` and/or `city` is provided. For more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      ),
    ),
  ),
  street2: v.optional(v.pipe(v.string(), v.description('The apartment, unit, or suite number.'))),
})

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const AmountSchema = v.partial(
  v.strictObject({
    currency: v.pipe(
      v.string(),
      v.description('The type of currency. Must be EUR (or EUR equivalent)'),
    ),
    value: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total value of amount. Must be >= 0'),
    ),
  }),
)

export type AmountSchema = v.InferOutput<typeof AmountSchema>

export const AttachmentSchema = v.strictObject({
  content: v.pipe(v.string(), v.description('The document in Base64-encoded string format.')),
  contentType: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The file format.\n\n Possible values: **application/pdf**, **image/jpg**, **image/jpeg**, **image/png**. ',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  filename: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the file including the file extension.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  pageName: v.optional(
    v.pipe(v.string(), v.description('The name of the file including the file extension.')),
  ),
  pageType: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies which side of the ID card is uploaded.\n\n* If the `type` is **driversLicense** or **identityCard**, you must set this to **front** or **back** and include both sides in the same API request.\n\n* For any other types, when this is omitted, we infer the page number based on the order of attachments.',
      ),
    ),
  ),
})

export type AttachmentSchema = v.InferOutput<typeof AttachmentSchema>

export const CALocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(12)),
    v.description('The 5- to 12-digit bank account number, without separators or whitespace.'),
  ),
  accountType: v.pipe(
    v.optional(v.picklist(['checking', 'savings']), 'checking'),
    v.description(
      'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    ),
  ),
  institutionNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description('The 3-digit institution number, without separators or whitespace.'),
  ),
  transitNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(5)),
    v.description('The 5-digit transit number, without separators or whitespace.'),
  ),
  type: v.pipe(v.optional(v.literal('caLocal'), 'caLocal'), v.description('**caLocal**')),
})

export type CALocalAccountIdentificationSchema = v.InferOutput<
  typeof CALocalAccountIdentificationSchema
>

export const CZLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(17)),
    v.description(
      'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    ),
  ),
  bankCode: v.pipe(
    v.pipe(v.string(), v.codePoints(4)),
    v.description('The 4-digit bank code (Kód banky), without separators or whitespace.'),
  ),
  type: v.pipe(v.optional(v.literal('czLocal'), 'czLocal'), v.description('**czLocal**')),
})

export type CZLocalAccountIdentificationSchema = v.InferOutput<
  typeof CZLocalAccountIdentificationSchema
>

export const DKLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(10)),
    v.description(
      'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    ),
  ),
  bankCode: v.pipe(
    v.pipe(v.string(), v.codePoints(4)),
    v.description(
      'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
    ),
  ),
  type: v.pipe(v.optional(v.literal('dkLocal'), 'dkLocal'), v.description('**dkLocal**')),
})

export type DKLocalAccountIdentificationSchema = v.InferOutput<
  typeof DKLocalAccountIdentificationSchema
>

export const HKLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(9), v.maxCodePoints(17)),
    v.description(
      'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    ),
  ),
  clearingCode: v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description('The 3-digit clearing code, without separators or whitespace.'),
  ),
  type: v.pipe(v.optional(v.literal('hkLocal'), 'hkLocal'), v.description('**hkLocal**')),
})

export type HKLocalAccountIdentificationSchema = v.InferOutput<
  typeof HKLocalAccountIdentificationSchema
>

export const HULocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(24)),
    v.description('The 24-digit bank account number, without separators or whitespace.'),
  ),
  type: v.pipe(v.optional(v.literal('huLocal'), 'huLocal'), v.description('**huLocal**')),
})

export type HULocalAccountIdentificationSchema = v.InferOutput<
  typeof HULocalAccountIdentificationSchema
>

export const IbanAccountIdentificationSchema = v.strictObject({
  bic: v.optional(
    v.pipe(v.string(), v.description("The bank's 8- or 11-character BIC or SWIFT code.")),
  ),
  iban: v.pipe(
    v.string(),
    v.description(
      'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('iban'), 'iban'), v.description('**iban**')),
})

export type IbanAccountIdentificationSchema = v.InferOutput<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(11)),
    v.description('The 11-digit bank account number, without separators or whitespace.'),
  ),
  type: v.pipe(v.optional(v.literal('noLocal'), 'noLocal'), v.description('**noLocal**')),
})

export type NOLocalAccountIdentificationSchema = v.InferOutput<
  typeof NOLocalAccountIdentificationSchema
>

export const NZLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(15), v.maxCodePoints(16)),
    v.description(
      'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('nzLocal'), 'nzLocal'), v.description('**nzLocal**')),
})

export type NZLocalAccountIdentificationSchema = v.InferOutput<
  typeof NZLocalAccountIdentificationSchema
>

export const NumberAndBicAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(34)),
    v.description(
      'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    ),
  ),
  additionalBankIdentification: v.optional(
    v.pipe(
      AdditionalBankIdentificationSchema,
      v.description(
        'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
      ),
    ),
  ),
  bic: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(11)),
    v.description("The bank's 8- or 11-character BIC or SWIFT code."),
  ),
  type: v.pipe(
    v.optional(v.literal('numberAndBic'), 'numberAndBic'),
    v.description('**numberAndBic**'),
  ),
})

export type NumberAndBicAccountIdentificationSchema = v.InferOutput<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description(
      'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('plLocal'), 'plLocal'), v.description('**plLocal**')),
})

export type PLLocalAccountIdentificationSchema = v.InferOutput<
  typeof PLLocalAccountIdentificationSchema
>

export const SELocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(10)),
    v.description(
      'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    ),
  ),
  clearingNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(5)),
    v.description(
      'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('seLocal'), 'seLocal'), v.description('**seLocal**')),
})

export type SELocalAccountIdentificationSchema = v.InferOutput<
  typeof SELocalAccountIdentificationSchema
>

export const SGLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(19)),
    v.description('The 4- to 19-digit bank account number, without separators or whitespace.'),
  ),
  bic: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(11)),
    v.description("The bank's 8- or 11-character BIC or SWIFT code."),
  ),
  type: v.pipe(v.optional(v.literal('sgLocal'), 'sgLocal'), v.description('**sgLocal**')),
})

export type SGLocalAccountIdentificationSchema = v.InferOutput<
  typeof SGLocalAccountIdentificationSchema
>

export const UKLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(8)),
    v.description('The 8-digit bank account number, without separators or whitespace.'),
  ),
  sortCode: v.pipe(
    v.pipe(v.string(), v.codePoints(6)),
    v.description(
      'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('ukLocal'), 'ukLocal'), v.description('**ukLocal**')),
})

export type UKLocalAccountIdentificationSchema = v.InferOutput<
  typeof UKLocalAccountIdentificationSchema
>

export const USLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(18)),
    v.description('The bank account number, without separators or whitespace.'),
  ),
  accountType: v.pipe(
    v.optional(v.picklist(['checking', 'savings']), 'checking'),
    v.description(
      'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    ),
  ),
  routingNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(9)),
    v.description(
      'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('usLocal'), 'usLocal'), v.description('**usLocal**')),
})

export type USLocalAccountIdentificationSchema = v.InferOutput<
  typeof USLocalAccountIdentificationSchema
>

export const BankAccountInfoSchema = v.partial(
  v.strictObject({
    accountIdentification: v.pipe(
      v.union([
        v.intersect([AULocalAccountIdentificationSchema, v.object({ type: v.literal('auLocal') })]),
        v.intersect([CALocalAccountIdentificationSchema, v.object({ type: v.literal('caLocal') })]),
        v.intersect([CZLocalAccountIdentificationSchema, v.object({ type: v.literal('czLocal') })]),
        v.intersect([DKLocalAccountIdentificationSchema, v.object({ type: v.literal('dkLocal') })]),
        v.intersect([HKLocalAccountIdentificationSchema, v.object({ type: v.literal('hkLocal') })]),
        v.intersect([HULocalAccountIdentificationSchema, v.object({ type: v.literal('huLocal') })]),
        v.intersect([IbanAccountIdentificationSchema, v.object({ type: v.literal('iban') })]),
        v.intersect([NOLocalAccountIdentificationSchema, v.object({ type: v.literal('noLocal') })]),
        v.intersect([NZLocalAccountIdentificationSchema, v.object({ type: v.literal('nzLocal') })]),
        v.intersect([
          NumberAndBicAccountIdentificationSchema,
          v.object({ type: v.literal('numberAndBic') }),
        ]),
        v.intersect([PLLocalAccountIdentificationSchema, v.object({ type: v.literal('plLocal') })]),
        v.intersect([SELocalAccountIdentificationSchema, v.object({ type: v.literal('seLocal') })]),
        v.intersect([SGLocalAccountIdentificationSchema, v.object({ type: v.literal('sgLocal') })]),
        v.intersect([UKLocalAccountIdentificationSchema, v.object({ type: v.literal('ukLocal') })]),
        v.intersect([USLocalAccountIdentificationSchema, v.object({ type: v.literal('usLocal') })]),
      ]),
      v.description('Identification of the bank account.'),
    ),
    accountType: v.pipe(
      v.string(),
      v.description('The type of bank account.'),
      v.metadata({ deprecated: true }),
    ),
    bankName: v.pipe(
      v.string(),
      v.description('The name of the banking institution where the bank account is held.'),
    ),
    countryCode: v.pipe(
      v.string(),
      v.description(
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the bank account is registered. For example, **NL**.',
      ),
    ),
    trustedSource: v.pipe(
      v.boolean(),
      v.description(
        'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type BankAccountInfoSchema = v.InferOutput<typeof BankAccountInfoSchema>

export const BirthDataSchema = v.partial(
  v.strictObject({
    dateOfBirth: v.pipe(
      v.string(),
      v.description("The individual's date of birth, in YYYY-MM-DD format."),
    ),
  }),
)

export type BirthDataSchema = v.InferOutput<typeof BirthDataSchema>

export const CapabilityProblemEntityRecursiveSchema = v.partial(
  v.strictObject({
    documents: v.pipe(
      v.array(v.string()),
      v.description(
        'List of document IDs corresponding to the verification errors from capabilities.',
      ),
    ),
    id: v.string(),
    type: v.picklist(['BankAccount', 'Document', 'LegalEntity', 'product']),
  }),
)

export type CapabilityProblemEntityRecursiveSchema = v.InferOutput<
  typeof CapabilityProblemEntityRecursiveSchema
>

export const CapabilityProblemEntitySchema = v.partial(
  v.strictObject({
    documents: v.pipe(
      v.array(v.string()),
      v.description(
        'List of document IDs corresponding to the verification errors from capabilities.',
      ),
    ),
    id: v.string(),
    owner: CapabilityProblemEntityRecursiveSchema,
    type: v.picklist(['BankAccount', 'Document', 'LegalEntity', 'product']),
  }),
)

export type CapabilityProblemEntitySchema = v.InferOutput<typeof CapabilityProblemEntitySchema>

export const RemediatingActionSchema = v.partial(
  v.strictObject({ code: v.string(), message: v.string() }),
)

export type RemediatingActionSchema = v.InferOutput<typeof RemediatingActionSchema>

export const VerificationErrorRecursiveSchema = v.partial(
  v.strictObject({
    capabilities: v.pipe(
      v.array(
        v.picklist([
          'acceptExternalFunding',
          'acceptPspFunding',
          'acceptTransactionInRestrictedCountries',
          'acceptTransactionInRestrictedCountriesCommercial',
          'acceptTransactionInRestrictedCountriesConsumer',
          'acceptTransactionInRestrictedIndustries',
          'acceptTransactionInRestrictedIndustriesCommercial',
          'acceptTransactionInRestrictedIndustriesConsumer',
          'acquiring',
          'atmWithdrawal',
          'atmWithdrawalCommercial',
          'atmWithdrawalConsumer',
          'atmWithdrawalInRestrictedCountries',
          'atmWithdrawalInRestrictedCountriesCommercial',
          'atmWithdrawalInRestrictedCountriesConsumer',
          'authorisedPaymentInstrumentUser',
          'getGrantOffers',
          'issueBankAccount',
          'issueCard',
          'issueCardCommercial',
          'issueCardConsumer',
          'issueChargeCard',
          'issueChargeCardCommercial',
          'issueCreditLimit',
          'localAcceptance',
          'payout',
          'payoutToTransferInstrument',
          'processing',
          'receiveFromBalanceAccount',
          'receiveFromPlatformPayments',
          'receiveFromThirdParty',
          'receiveFromTransferInstrument',
          'receiveGrants',
          'receivePayments',
          'sendToBalanceAccount',
          'sendToThirdParty',
          'sendToTransferInstrument',
          'thirdPartyFunding',
          'useCard',
          'useCardCommercial',
          'useCardConsumer',
          'useCardInRestrictedCountries',
          'useCardInRestrictedCountriesCommercial',
          'useCardInRestrictedCountriesConsumer',
          'useCardInRestrictedIndustries',
          'useCardInRestrictedIndustriesCommercial',
          'useCardInRestrictedIndustriesConsumer',
          'useChargeCard',
          'useChargeCardCommercial',
          'withdrawFromAtm',
          'withdrawFromAtmCommercial',
          'withdrawFromAtmConsumer',
          'withdrawFromAtmInRestrictedCountries',
          'withdrawFromAtmInRestrictedCountriesCommercial',
          'withdrawFromAtmInRestrictedCountriesConsumer',
        ]),
      ),
      v.description(
        'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
      ),
    ),
    code: v.pipe(v.string(), v.description('The general error code.')),
    message: v.pipe(v.string(), v.description('The general error message.')),
    type: v.pipe(
      v.picklist(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus', 'rejected']),
      v.description(
        'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
      ),
    ),
    remediatingActions: v.pipe(
      v.array(RemediatingActionSchema),
      v.description('An object containing possible solutions to fix a verification error.'),
    ),
  }),
)

export type VerificationErrorRecursiveSchema = v.InferOutput<
  typeof VerificationErrorRecursiveSchema
>

export const VerificationErrorSchema = v.partial(
  v.strictObject({
    capabilities: v.pipe(
      v.array(
        v.picklist([
          'acceptExternalFunding',
          'acceptPspFunding',
          'acceptTransactionInRestrictedCountries',
          'acceptTransactionInRestrictedCountriesCommercial',
          'acceptTransactionInRestrictedCountriesConsumer',
          'acceptTransactionInRestrictedIndustries',
          'acceptTransactionInRestrictedIndustriesCommercial',
          'acceptTransactionInRestrictedIndustriesConsumer',
          'acquiring',
          'atmWithdrawal',
          'atmWithdrawalCommercial',
          'atmWithdrawalConsumer',
          'atmWithdrawalInRestrictedCountries',
          'atmWithdrawalInRestrictedCountriesCommercial',
          'atmWithdrawalInRestrictedCountriesConsumer',
          'authorisedPaymentInstrumentUser',
          'getGrantOffers',
          'issueBankAccount',
          'issueCard',
          'issueCardCommercial',
          'issueCardConsumer',
          'issueChargeCard',
          'issueChargeCardCommercial',
          'issueCreditLimit',
          'localAcceptance',
          'payout',
          'payoutToTransferInstrument',
          'processing',
          'receiveFromBalanceAccount',
          'receiveFromPlatformPayments',
          'receiveFromThirdParty',
          'receiveFromTransferInstrument',
          'receiveGrants',
          'receivePayments',
          'sendToBalanceAccount',
          'sendToThirdParty',
          'sendToTransferInstrument',
          'thirdPartyFunding',
          'useCard',
          'useCardCommercial',
          'useCardConsumer',
          'useCardInRestrictedCountries',
          'useCardInRestrictedCountriesCommercial',
          'useCardInRestrictedCountriesConsumer',
          'useCardInRestrictedIndustries',
          'useCardInRestrictedIndustriesCommercial',
          'useCardInRestrictedIndustriesConsumer',
          'useChargeCard',
          'useChargeCardCommercial',
          'withdrawFromAtm',
          'withdrawFromAtmCommercial',
          'withdrawFromAtmConsumer',
          'withdrawFromAtmInRestrictedCountries',
          'withdrawFromAtmInRestrictedCountriesCommercial',
          'withdrawFromAtmInRestrictedCountriesConsumer',
        ]),
      ),
      v.description(
        'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
      ),
    ),
    code: v.pipe(v.string(), v.description('The general error code.')),
    message: v.pipe(v.string(), v.description('The general error message.')),
    remediatingActions: v.pipe(
      v.array(RemediatingActionSchema),
      v.description('An object containing possible solutions to fix a verification error.'),
    ),
    subErrors: v.pipe(
      v.array(VerificationErrorRecursiveSchema),
      v.description(
        'An array containing more granular information about the cause of the verification error.',
      ),
    ),
    type: v.pipe(
      v.picklist(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus', 'rejected']),
      v.description(
        'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
      ),
    ),
  }),
)

export type VerificationErrorSchema = v.InferOutput<typeof VerificationErrorSchema>

export const CapabilityProblemSchema = v.partial(
  v.strictObject({
    entity: CapabilityProblemEntitySchema,
    verificationErrors: v.array(VerificationErrorSchema),
  }),
)

export type CapabilityProblemSchema = v.InferOutput<typeof CapabilityProblemSchema>

export const FinancierSchema = v.strictObject({
  amount: v.pipe(AmountSchema, v.description('The amount of the funds the financier provided.')),
  firstName: v.pipe(v.string(), v.description("The financier's first name.")),
  lastName: v.pipe(v.string(), v.description("The financier's last name.")),
  location: v.pipe(
    v.string(),
    v.description(
      'The city and country/region where the financier is currently located. For example: Chicago, USA',
    ),
  ),
})

export type FinancierSchema = v.InferOutput<typeof FinancierSchema>

export const SourceOfFundsSchema = v.strictObject({
  adyenProcessedFunds: v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether the funds are coming from transactions processed by Adyen. If **false**, the `type` is required.',
    ),
  ),
  amount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'Required if `type` is **business**, **assetSale**, **gamblingWinnings** or **inheritance**.\n\nFor `type` **business**, provide the annual turn over of the business. For `type` **assetSale**, **gamblingWinnings** or **inheritance**, provide the amount of the funds.',
      ),
    ),
  ),
  assetMonthsHeld: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of months that the asset has been in possession of the user.\n\nFor example, if the source of funds is of type **cryptocurrencyIncome** then `assetMonthsHeld` is the number of months the user has owned the cryptocurrency.',
      ),
    ),
  ),
  cryptocurrencyExchange: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required if `type` is **cryptocurrencyIncome**. The cryptocurrency exchange where the funds were acquired.',
      ),
    ),
  ),
  dateOfFundsReceived: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Required if `type` is **donations** or **inheritance**. The date the funds were received, in YYYY-MM-DD format.',
      ),
    ),
  ),
  dateOfSourceEvent: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Required if `type` is **assetSale** or **gamblingWinnings**. The date the funds were received, in YYYY-MM-DD format.\n\nFor example, if the source of funds is of type **assetSale**, the dateOfSourceEvent is the date of the sale. If the source of funds is of type **gamblingWinnings**, the dateOfSourceEvent is the date of winnings.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required if `type` is **business** or **assetSale**. A description for the source of funds.\n\nFor example, for `type` **business**, provide a description of where the business transactions come from, such as payments through bank transfer. For `type` **assetSale**, provide a description of the asset. For example, the address of a residential property if it is a property sale.',
      ),
    ),
  ),
  financiers: v.optional(
    v.pipe(
      v.array(FinancierSchema),
      v.description(
        'Required if `type` is **thirdPartyFunding**. Information about the financiers.',
      ),
    ),
  ),
  originatorLegalEntityId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required if `type` is **donations** or **inheritance**. The legal entity ID representing the originator of the source of funds.\n\nFor example, if the source of funds is **inheritance**, then `originatorOfFundsReference` should be the legal entity reference of the benefactor.',
      ),
    ),
  ),
  purpose: v.optional(
    v.pipe(
      v.string(),
      v.description('Required if `type` is **donations**. The reason for receiving the funds.'),
    ),
  ),
  relationship: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required if `type` is **donations** or **inheritance**. The relationship of the originator of the funds to the recipient.',
      ),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'business',
        'employment',
        'donations',
        'inheritance',
        'financialAid',
        'rentalIncome',
        'dividendIncome',
        'royaltyIncome',
        'thirdPartyFunding',
        'pensionIncome',
        'insuranceSettlement',
        'cryptocurrencyIncome',
        'assetSale',
        'loans',
        'gamblingWinnings',
      ]),
      v.description(
        'The type of the source of funds.\n\n\n\nPossible values:\n*  **business**\n*  **employment**\n*  **donations**\n*  **inheritance**\n*  **financialAid**\n*  **rentalIncome**\n*  **dividendIncome**\n*  **royaltyIncome**\n*  **thirdPartyFunding**\n*  **pensionIncome**\n*  **insuranceSettlement**\n*  **cryptocurrencyIncome**\n*  **assetSale**\n*  **loans**\n*  **gamblingWinnings**\n\n',
      ),
    ),
  ),
  website: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required if `type` is **gamblingWinnings**. The location of the gambling site for the winnings.\n\nFor example, if the source of funds is online gambling, provide the website of the gambling company.',
      ),
    ),
  ),
})

export type SourceOfFundsSchema = v.InferOutput<typeof SourceOfFundsSchema>

export const WebDataSchema = v.partial(
  v.strictObject({
    webAddress: v.pipe(v.string(), v.description('The URL of the website or the app store URL.')),
    webAddressId: v.pipe(
      v.string(),
      v.description('The unique identifier of the web address.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type WebDataSchema = v.InferOutput<typeof WebDataSchema>

export const WebDataExemptionSchema = v.partial(
  v.strictObject({
    reason: v.pipe(
      v.picklist(['noOnlinePresence', 'notCollectedDuringOnboarding']),
      v.description(
        'The reason why the web data was not provided. Possible value: **noOnlinePresence**.',
      ),
    ),
  }),
)

export type WebDataExemptionSchema = v.InferOutput<typeof WebDataExemptionSchema>

export const BusinessLineSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the business line.'),
    v.metadata({ readOnly: true }),
  ),
  industryCode: v.pipe(
    v.string(),
    v.description(
      'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
    ),
  ),
  industryCodeDescription: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the industry code.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  legalEntityId: v.pipe(
    v.string(),
    v.description(
      'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
    ),
  ),
  problems: v.optional(
    v.pipe(
      v.array(CapabilityProblemSchema),
      v.description('The verification errors related to capabilities for this supporting entity.'),
    ),
  ),
  salesChannels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      ),
    ),
  ),
  service: v.pipe(
    v.picklist(['paymentProcessing', 'issuing', 'banking']),
    v.description(
      'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
    ),
  ),
  sourceOfFunds: v.optional(
    v.pipe(
      SourceOfFundsSchema,
      v.description(
        "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
      ),
    ),
  ),
  webData: v.optional(
    v.pipe(
      v.array(WebDataSchema),
      v.description(
        "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      ),
    ),
  ),
  webDataExemption: v.optional(
    v.pipe(WebDataExemptionSchema, v.description('The reason why the web data is not provided.')),
  ),
})

export type BusinessLineSchema = v.InferOutput<typeof BusinessLineSchema>

export const BusinessLineInfoSchema = v.strictObject({
  industryCode: v.pipe(
    v.string(),
    v.description(
      'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
    ),
  ),
  industryCodeDescription: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the industry code.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  legalEntityId: v.pipe(
    v.string(),
    v.description(
      'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
    ),
  ),
  salesChannels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      ),
    ),
  ),
  service: v.pipe(
    v.picklist(['paymentProcessing', 'issuing', 'banking']),
    v.description(
      'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
    ),
  ),
  sourceOfFunds: v.optional(
    v.pipe(
      SourceOfFundsSchema,
      v.description(
        "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
      ),
    ),
  ),
  webData: v.optional(
    v.pipe(
      v.array(WebDataSchema),
      v.description(
        "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      ),
    ),
  ),
  webDataExemption: v.optional(
    v.pipe(WebDataExemptionSchema, v.description('The reason why the web data is not provided.')),
  ),
})

export type BusinessLineInfoSchema = v.InferOutput<typeof BusinessLineInfoSchema>

export const BusinessLineInfoUpdateSchema = v.partial(
  v.strictObject({
    industryCode: v.pipe(
      v.string(),
      v.description(
        'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
      ),
    ),
    industryCodeDescription: v.pipe(
      v.string(),
      v.description('The description of the industry code.'),
      v.metadata({ readOnly: true }),
    ),
    salesChannels: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      ),
    ),
    sourceOfFunds: v.pipe(
      SourceOfFundsSchema,
      v.description(
        "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
      ),
    ),
    webData: v.pipe(
      v.array(WebDataSchema),
      v.description(
        "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      ),
    ),
    webDataExemption: v.pipe(
      WebDataExemptionSchema,
      v.description('The reason why the web data is not provided.'),
    ),
  }),
)

export type BusinessLineInfoUpdateSchema = v.InferOutput<typeof BusinessLineInfoUpdateSchema>

export const BusinessLinesSchema = v.strictObject({
  businessLines: v.pipe(v.array(BusinessLineSchema), v.description('List of business lines.')),
})

export type BusinessLinesSchema = v.InferOutput<typeof BusinessLinesSchema>

export const CalculatePciStatusRequestSchema = v.partial(
  v.strictObject({
    additionalSalesChannels: v.pipe(
      v.array(v.picklist(['eCommerce', 'ecomMoto', 'pos', 'posMoto'])),
      v.description(
        'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
      ),
    ),
  }),
)

export type CalculatePciStatusRequestSchema = v.InferOutput<typeof CalculatePciStatusRequestSchema>

export const CalculatePciStatusResponseSchema = v.partial(
  v.strictObject({
    signingRequired: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the user is required to sign PCI questionnaires. If **false**, they do not need to sign any questionnaires.',
      ),
    ),
  }),
)

export type CalculatePciStatusResponseSchema = v.InferOutput<
  typeof CalculatePciStatusResponseSchema
>

export const CalculateTermsOfServiceStatusResponseSchema = v.partial(
  v.strictObject({
    termsOfServiceTypes: v.pipe(
      v.array(
        v.picklist([
          'adyenAccount',
          'adyenCapital',
          'adyenCapitalCashAdvance',
          'adyenCard',
          'adyenChargeCard',
          'adyenForPlatformsAdvanced',
          'adyenForPlatformsManage',
          'adyenFranchisee',
          'adyenIssuing',
          'adyenPccr',
          'directDebit',
          'kycOnInvite',
        ]),
      ),
      v.description(
        'The type of Terms of Service that the legal entity needs to accept. If empty, no Terms of Service needs to be accepted.',
      ),
    ),
  }),
)

export type CalculateTermsOfServiceStatusResponseSchema = v.InferOutput<
  typeof CalculateTermsOfServiceStatusResponseSchema
>

export const CapabilitySettingsSchema = v.partial(
  v.strictObject({
    amountPerIndustry: v.pipe(
      v.record(v.string(), AmountSchema),
      v.description('The maximum amount a card holder can spend per industry.'),
    ),
    authorizedCardUsers: v.pipe(
      v.boolean(),
      v.description('The number of card holders who can use the card.'),
    ),
    fundingSource: v.pipe(
      v.array(v.picklist(['credit', 'debit', 'prepaid'])),
      v.description('The funding source of the card, for example **debit**.'),
    ),
    interval: v.pipe(
      v.picklist(['daily', 'monthly', 'weekly']),
      v.description('The period when the rule conditions apply.'),
    ),
    maxAmount: v.pipe(
      AmountSchema,
      v.description('The maximum amount a card holder can withdraw per day.'),
    ),
  }),
)

export type CapabilitySettingsSchema = v.InferOutput<typeof CapabilitySettingsSchema>

export const CheckTaxElectronicDeliveryConsentResponseSchema = v.partial(
  v.strictObject({
    US1099k: v.pipe(
      v.boolean(),
      v.description('Consent to electronically deliver tax form US1099-K.'),
    ),
  }),
)

export type CheckTaxElectronicDeliveryConsentResponseSchema = v.InferOutput<
  typeof CheckTaxElectronicDeliveryConsentResponseSchema
>

export const DataReviewConfirmationResponseSchema = v.partial(
  v.strictObject({
    dataReviewedAt: v.pipe(v.string(), v.description('Date when data review was confirmed.')),
  }),
)

export type DataReviewConfirmationResponseSchema = v.InferOutput<
  typeof DataReviewConfirmationResponseSchema
>

export const OwnerEntitySchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description(
      'Unique identifier of the resource that owns the document. For `type` **legalEntity**, this value is the unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id). For `type` **bankAccount**, this value is the unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'Type of resource that owns the document.\n\nPossible values: **legalEntity**, **bankAccount**.',
    ),
  ),
})

export type OwnerEntitySchema = v.InferOutput<typeof OwnerEntitySchema>

export const DocumentSchema = v.strictObject({
  attachment: v.optional(
    v.pipe(
      AttachmentSchema,
      v.description('Object that contains the document.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  attachments: v.optional(
    v.pipe(
      v.array(AttachmentSchema),
      v.description(
        'Array that contains the document. The array supports multiple attachments for uploading different sides or pages of a document.',
      ),
    ),
  ),
  creationDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation date of the document.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.pipe(v.string(), v.description('Your description for the document.')),
  expiryDate: v.optional(
    v.pipe(
      v.string(),
      v.description('The expiry date of the document, in YYYY-MM-DD format.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  fileName: v.optional(v.pipe(v.string(), v.description('The filename of the document.'))),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the document.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  issuerCountry: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  issuerState: v.optional(
    v.pipe(
      v.string(),
      v.description('The state or province where the document was issued (AU only).'),
      v.metadata({ deprecated: true }),
    ),
  ),
  modificationDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The modification date of the document.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  number: v.optional(v.pipe(v.string(), v.description('The number in the document.'))),
  owner: v.optional(
    v.pipe(
      OwnerEntitySchema,
      v.description('Contains information about the resource that owns the document.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
      'bankStatement',
      'driversLicense',
      'identityCard',
      'nationalIdNumber',
      'passport',
      'proofOfAddress',
      'proofOfNationalIdNumber',
      'proofOfResidency',
      'registrationDocument',
      'vatDocument',
      'proofOfOrganizationTaxInfo',
      'proofOfIndividualTaxId',
      'proofOfOwnership',
      'proofOfSignatory',
      'liveSelfie',
      'proofOfIndustry',
      'constitutionalDocument',
      'proofOfFundingOrWealthSource',
      'proofOfRelationship',
      'proofOfDirector',
    ]),
    v.description(
      'Type of document, used when providing an ID number or uploading a document. The possible values depend on the legal entity type.\n\n* For **organization**, the `type` values can be **proofOfAddress**, **registrationDocument**, **vatDocument**, **proofOfOrganizationTaxInfo**, **proofOfOwnership**, **proofOfIndustry**, **proofOfSignatory**, **proofOfDirector**, or **proofOfFundingOrWealthSource**.\n\n* For **individual**, the `type` values can be **identityCard**, **driversLicense**, **passport**, **liveSelfie**, **proofOfNationalIdNumber**, **proofOfResidency**, **proofOfIndustry**, **proofOfIndividualTaxId**, **proofOfFundingOrWealthSource** or **proofOfRelationship**.\n\n* For **soleProprietorship**, the `type` values can be **constitutionalDocument**, **proofOfAddress**, or **proofOfIndustry**.\n\n* For **trust**, the `type` value is **constitutionalDocument**.\n\n* For **unincorporatedPartnership**, the `type` value is **constitutionalDocument**.\n\n* Use **bankStatement** to upload documents for a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
    ),
  ),
})

export type DocumentSchema = v.InferOutput<typeof DocumentSchema>

export const DocumentPageSchema = v.partial(
  v.strictObject({
    pageName: v.string(),
    pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: v.picklist(['BACK', 'FRONT', 'UNDEFINED']),
  }),
)

export type DocumentPageSchema = v.InferOutput<typeof DocumentPageSchema>

export const DocumentReferenceSchema = v.partial(
  v.strictObject({
    active: v.pipe(
      v.boolean(),
      v.description('Identifies whether the document is active and used for checks.'),
    ),
    description: v.pipe(v.string(), v.description('Your description for the document.')),
    fileName: v.pipe(v.string(), v.description('Document name.')),
    id: v.pipe(v.string(), v.description('The unique identifier of the resource.')),
    modificationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The modification date of the document.'),
    ),
    pages: v.pipe(v.array(DocumentPageSchema), v.description('List of document pages')),
    type: v.pipe(
      v.string(),
      v.description('Type of document, used when providing an ID number or uploading a document.'),
    ),
  }),
)

export type DocumentReferenceSchema = v.InferOutput<typeof DocumentReferenceSchema>

export const EntityReferenceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The unique identifier of the resource.')),
  }),
)

export type EntityReferenceSchema = v.InferOutput<typeof EntityReferenceSchema>

export const FinancialReportSchema = v.partial(
  v.strictObject({
    annualTurnover: v.pipe(v.string(), v.description('The annual turnover of the business.')),
    balanceSheetTotal: v.pipe(
      v.string(),
      v.description('The balance sheet total of the business.'),
    ),
    currencyOfFinancialData: v.pipe(
      v.string(),
      v.description('The currency used for the financial data.'),
    ),
    dateOfFinancialData: v.pipe(
      v.string(),
      v.description('The date the financial data were provided, in YYYY-MM-DD format.'),
    ),
    employeeCount: v.pipe(v.string(), v.description('The number of employees of the business.')),
    netAssets: v.pipe(v.string(), v.description('The net assets of the business.')),
  }),
)

export type FinancialReportSchema = v.InferOutput<typeof FinancialReportSchema>

export const GeneratePciDescriptionRequestSchema = v.partial(
  v.strictObject({
    additionalSalesChannels: v.pipe(
      v.array(v.picklist(['eCommerce', 'ecomMoto', 'pos', 'posMoto'])),
      v.description(
        'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
      ),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        'Sets the language of the PCI questionnaire. Its value is a two-character [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) language code, for example, **en**.',
      ),
    ),
  }),
)

export type GeneratePciDescriptionRequestSchema = v.InferOutput<
  typeof GeneratePciDescriptionRequestSchema
>

export const GeneratePciDescriptionResponseSchema = v.partial(
  v.strictObject({
    content: v.pipe(
      v.string(),
      v.description('The generated questionnaires in a base64 encoded format.'),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code for the questionnaire. For example, **en**.',
      ),
    ),
    pciTemplateReferences: v.pipe(
      v.array(v.string()),
      v.description(
        'The array of Adyen-generated unique identifiers for the questionnaires. If empty, the user is not required to sign questionnaires.',
      ),
    ),
  }),
)

export type GeneratePciDescriptionResponseSchema = v.InferOutput<
  typeof GeneratePciDescriptionResponseSchema
>

export const GetAcceptedTermsOfServiceDocumentResponseSchema = v.partial(
  v.strictObject({
    document: v.pipe(
      v.string(),
      v.description(
        'The accepted Terms of Service document in the requested format represented as a Base64-encoded bytes array.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the legal entity.')),
    termsOfServiceAcceptanceReference: v.pipe(
      v.string(),
      v.description('An Adyen-generated reference for the accepted Terms of Service.'),
    ),
    termsOfServiceDocumentFormat: v.pipe(
      v.picklist(['JSON', 'PDF', 'TXT']),
      v.description('The format of the Terms of Service document.'),
    ),
  }),
)

export type GetAcceptedTermsOfServiceDocumentResponseSchema = v.InferOutput<
  typeof GetAcceptedTermsOfServiceDocumentResponseSchema
>

export const PciDocumentInfoSchema = v.partial(
  v.strictObject({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the signed questionnaire.')),
    validUntil: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      ),
    ),
  }),
)

export type PciDocumentInfoSchema = v.InferOutput<typeof PciDocumentInfoSchema>

export const GetPciQuestionnaireInfosResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(PciDocumentInfoSchema),
      v.description('Information about the signed PCI questionnaires.'),
    ),
  }),
)

export type GetPciQuestionnaireInfosResponseSchema = v.InferOutput<
  typeof GetPciQuestionnaireInfosResponseSchema
>

export const GetPciQuestionnaireResponseSchema = v.partial(
  v.strictObject({
    content: v.pipe(
      v.string(),
      v.description('The generated questionnaire in a base64 encoded format.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the signed questionnaire.')),
    validUntil: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      ),
    ),
  }),
)

export type GetPciQuestionnaireResponseSchema = v.InferOutput<
  typeof GetPciQuestionnaireResponseSchema
>

export const TermsOfServiceAcceptanceInfoSchema = v.partial(
  v.strictObject({
    acceptedBy: v.pipe(
      v.string(),
      v.description('The unique identifier of the user that accepted the Terms of Service.'),
    ),
    acceptedFor: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the legal entity for which the Terms of Service are accepted.',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date when the Terms of Service were accepted, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('An Adyen-generated reference for the accepted Terms of Service.'),
    ),
    type: v.pipe(
      v.picklist([
        'adyenAccount',
        'adyenCapital',
        'adyenCapitalCashAdvance',
        'adyenCard',
        'adyenChargeCard',
        'adyenForPlatformsAdvanced',
        'adyenForPlatformsManage',
        'adyenFranchisee',
        'adyenIssuing',
        'adyenPccr',
        'directDebit',
        'kycOnInvite',
      ]),
      v.description(
        'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      ),
    ),
    validTo: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The expiration date for the Terms of Service acceptance, in ISO 8601 extended format. For example, 2022-12-18T00:00:00+01:00.',
      ),
    ),
  }),
)

export type TermsOfServiceAcceptanceInfoSchema = v.InferOutput<
  typeof TermsOfServiceAcceptanceInfoSchema
>

export const GetTermsOfServiceAcceptanceInfosResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(TermsOfServiceAcceptanceInfoSchema),
      v.description('The Terms of Service acceptance information.'),
    ),
  }),
)

export type GetTermsOfServiceAcceptanceInfosResponseSchema = v.InferOutput<
  typeof GetTermsOfServiceAcceptanceInfosResponseSchema
>

export const GetTermsOfServiceDocumentRequestSchema = v.strictObject({
  language: v.pipe(
    v.string(),
    v.description(
      'The language to be used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible values: **en** for English or **fr** for French.',
    ),
  ),
  termsOfServiceDocumentFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The requested format for the Terms of Service document. Default value: JSON. Possible values: **JSON**, **PDF**, or **TXT**.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
      'adyenAccount',
      'adyenCapital',
      'adyenCapitalCashAdvance',
      'adyenCard',
      'adyenChargeCard',
      'adyenForPlatformsAdvanced',
      'adyenForPlatformsManage',
      'adyenFranchisee',
      'adyenIssuing',
      'adyenPccr',
      'directDebit',
      'kycOnInvite',
    ]),
    v.description(
      'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
    ),
  ),
})

export type GetTermsOfServiceDocumentRequestSchema = v.InferOutput<
  typeof GetTermsOfServiceDocumentRequestSchema
>

export const GetTermsOfServiceDocumentResponseSchema = v.partial(
  v.strictObject({
    document: v.pipe(
      v.string(),
      v.description('The Terms of Service document in Base64-encoded format.'),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the legal entity.')),
    language: v.pipe(
      v.string(),
      v.description(
        'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
      ),
    ),
    termsOfServiceDocumentFormat: v.pipe(
      v.string(),
      v.description('The format of the Terms of Service document.'),
    ),
    termsOfServiceDocumentId: v.pipe(
      v.string(),
      v.description('The unique identifier of the Terms of Service document.'),
    ),
    type: v.pipe(
      v.picklist([
        'adyenAccount',
        'adyenCapital',
        'adyenCapitalCashAdvance',
        'adyenCard',
        'adyenChargeCard',
        'adyenForPlatformsAdvanced',
        'adyenForPlatformsManage',
        'adyenFranchisee',
        'adyenIssuing',
        'adyenPccr',
        'directDebit',
        'kycOnInvite',
      ]),
      v.description(
        'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      ),
    ),
  }),
)

export type GetTermsOfServiceDocumentResponseSchema = v.InferOutput<
  typeof GetTermsOfServiceDocumentResponseSchema
>

export const IdentificationDataSchema = v.strictObject({
  cardNumber: v.optional(
    v.pipe(v.string(), v.description('The card number of the document that was issued (AU only).')),
  ),
  expiryDate: v.optional(
    v.pipe(v.string(), v.description('The expiry date of the document, in YYYY-MM-DD format.')),
  ),
  issuerCountry: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  issuerState: v.optional(
    v.pipe(
      v.string(),
      v.description('The state or province where the document was issued (AU only).'),
    ),
  ),
  nationalIdExempt: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Applies only to individuals in the US. Set to **true** if the individual does not have an SSN. To verify their identity, Adyen will require them to upload an ID document.',
      ),
    ),
  ),
  number: v.optional(v.pipe(v.string(), v.description('The number in the document.'))),
  type: v.pipe(
    v.picklist(['nationalIdNumber', 'passport', 'driversLicense', 'identityCard']),
    v.description(
      'Type of identity data. For individuals, the following types are supported. See our [onboarding guide](https://docs.adyen.com/platforms/onboard-users/onboarding-steps/?onboarding_type=custom) for other supported countries.\n\n- Australia: **driversLicense**, **passport**\n\n- Hong Kong: **driversLicense**, **nationalIdNumber**, **passport**\n\n- New Zealand: **driversLicense**, **passport**\n\n- Singapore: **driversLicense**, **nationalIdNumber**, **passport** \n\n- All other supported countries: **nationalIdNumber**',
    ),
  ),
})

export type IdentificationDataSchema = v.InferOutput<typeof IdentificationDataSchema>

export const NameSchema = v.strictObject({
  firstName: v.pipe(
    v.string(),
    v.description(
      "The individual's first name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters. For example, a `firstName` of N and `lastName` of Ha is accepted.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    ),
  ),
  infix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The infix in the individual's name, if any.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only symbols, only numbers, or only spaces.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
      ),
    ),
  ),
  lastName: v.pipe(
    v.string(),
    v.description(
      "The individual's last name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    ),
  ),
})

export type NameSchema = v.InferOutput<typeof NameSchema>

export const PhoneNumberSchema = v.strictObject({
  number: v.pipe(
    v.string(),
    v.description(
      'The full phone number, including the country code. For example, **+3112345678**.',
    ),
  ),
  phoneCountryCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code prefix of the phone number. For example, **US** or **NL**.\n\nThe value of the `phoneCountryCode` is determined by the country code digit(s) of `phone.number`',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The type of phone number.\n Possible values: **mobile**, **landline**, **sip**, **fax.** ',
      ),
    ),
  ),
})

export type PhoneNumberSchema = v.InferOutput<typeof PhoneNumberSchema>

export const SupportSchema = v.partial(
  v.strictObject({
    email: v.pipe(
      v.string(),
      v.description(
        'The support email address of the legal entity. Required if you have a platform setup.',
      ),
    ),
    phone: v.pipe(
      PhoneNumberSchema,
      v.description(
        'The support phone number of the legal entity. Required if you have a platform setup.',
      ),
    ),
  }),
)

export type SupportSchema = v.InferOutput<typeof SupportSchema>

export const TaxInformationSchema = v.partial(
  v.strictObject({
    country: v.pipe(
      v.pipe(v.string(), v.codePoints(2)),
      v.description(
        'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
      ),
    ),
    number: v.pipe(
      v.string(),
      v.description('The tax ID number (TIN) of the organization or individual.'),
    ),
    numberAbsent: v.pipe(
      v.boolean(),
      v.description(
        'Set this to **true** if the legal entity or legal arrangement does not have a tax ID number (TIN). Only applicable in Australia.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The TIN type depending on the country where it was issued. Only provide if the country has multiple tax IDs: Singapore, Sweden, the UK, or the US. For example, provide **SSN**, **EIN**, or **ITIN** for the US.',
      ),
    ),
  }),
)

export type TaxInformationSchema = v.InferOutput<typeof TaxInformationSchema>

export const IndividualSchema = v.strictObject({
  birthData: v.optional(
    v.pipe(BirthDataSchema, v.description("The individual's birth information.")),
  ),
  email: v.optional(v.pipe(v.string(), v.description('The email address of the legal entity.'))),
  identificationData: v.optional(
    v.pipe(
      IdentificationDataSchema,
      v.description("Information about the individual's identification document."),
    ),
  ),
  name: v.pipe(
    NameSchema,
    v.description(
      "The individual's name. The combined length of `firstName` and `lastName` must be at least 3 characters.\n\nOnly **-**, **—**, **.**, **/** are allowed as special characters.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    ),
  ),
  nationality: v.optional(v.pipe(v.string(), v.description("The individual's nationality."))),
  phone: v.optional(
    v.pipe(PhoneNumberSchema, v.description('The phone number of the legal entity.')),
  ),
  residentialAddress: v.pipe(
    AddressSchema,
    v.description(
      'The residential address of the individual. Individuals cannot use a PO box as their residential address.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    ),
  ),
  support: v.optional(
    v.pipe(
      SupportSchema,
      v.description(
        'Support information for the legal entity. Required if you have a platform setup.',
      ),
    ),
  ),
  taxInformation: v.optional(
    v.pipe(v.array(TaxInformationSchema), v.description('The tax information of the individual.')),
  ),
  webData: v.optional(
    v.pipe(
      WebDataSchema,
      v.description('The website and app URL of the legal entity.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type IndividualSchema = v.InferOutput<typeof IndividualSchema>

export const SupportingEntityCapabilitySchema = v.partial(
  v.strictObject({
    allowed: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the capability is allowed for the supporting entity.\n\nIf a capability is allowed for a supporting entity but not for the parent legal entity, this means the legal entity has other supporting entities that failed verification.\n\n**You can use the allowed supporting entity** regardless of the verification status of other supporting entities.',
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Supporting entity reference '),
      v.metadata({ readOnly: true }),
    ),
    requested: v.pipe(
      v.boolean(),
      v.description('Indicates whether the supporting entity capability is requested. '),
      v.metadata({ readOnly: true }),
    ),
    verificationStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the verification checks for the capability of the supporting entity.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type SupportingEntityCapabilitySchema = v.InferOutput<
  typeof SupportingEntityCapabilitySchema
>

export const LegalEntityCapabilitySchema = v.partial(
  v.strictObject({
    allowed: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful.',
      ),
      v.metadata({ readOnly: true }),
    ),
    allowedLevel: v.pipe(
      v.picklist(['high', 'low', 'medium', 'notApplicable']),
      v.description(
        'The capability level that is allowed for the legal entity.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
      ),
      v.metadata({ readOnly: true }),
    ),
    allowedSettings: v.pipe(
      CapabilitySettingsSchema,
      v.description('The settings that are allowed for the legal entity.'),
      v.metadata({ readOnly: true }),
    ),
    requested: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the capability is requested. To check whether the legal entity is permitted to use the capability, refer to the `allowed` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
    requestedLevel: v.pipe(
      v.picklist(['high', 'low', 'medium', 'notApplicable']),
      v.description(
        'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
      ),
      v.metadata({ readOnly: true }),
    ),
    requestedSettings: v.pipe(
      CapabilitySettingsSchema,
      v.description('The settings that are requested for the legal entity.'),
      v.metadata({ readOnly: true }),
    ),
    transferInstruments: v.pipe(
      v.array(SupportingEntityCapabilitySchema),
      v.description(
        'The capability status of transfer instruments associated with the legal entity.',
      ),
      v.metadata({ readOnly: true }),
    ),
    verificationStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type LegalEntityCapabilitySchema = v.InferOutput<typeof LegalEntityCapabilitySchema>

export const LegalEntityAssociationSchema = v.strictObject({
  associatorId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of another legal entity with which the `legalEntityId` is associated. When the `legalEntityId` is associated to legal entities other than the current one, the response returns all the associations.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  entityType: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The legal entity type of associated legal entity.\n\nFor example, **organization**, **soleProprietorship** or **individual**.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  jobTitle: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The individual's job title if the `type` is **uboThroughControl** or **signatory**.",
      ),
    ),
  ),
  legalEntityId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).',
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).\n\n- For **individual**, `name.firstName` and `name.lastName`.\n- For **organization**, `legalName`.\n- For **soleProprietorship**, `name`.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  nominee: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Default value: **false**\nSet to **true** if the entity association `type` **director**, **secondaryPartner** or **shareholder** is also a nominee. Only applicable to New Zealand.',
      ),
    ),
  ),
  relationship: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The individual's relationship to a legal representative if the `type` is **legalRepresentative**. Possible values: **parent**, **guardian**.",
      ),
    ),
  ),
  settlorExemptionReason: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Defines the KYC exemption reason for a settlor associated with a trust. Only applicable to trusts in Australia.\n\nFor example, **professionalServiceProvider**, **deceased**, or **contributionBelowThreshold**.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
      'definedBeneficiary',
      'director',
      'immediateParentCompany',
      'legalRepresentative',
      'pciSignatory',
      'protector',
      'secondaryPartner',
      'secondaryTrustee',
      'settlor',
      'signatory',
      'soleProprietorship',
      'trust',
      'trustOwnership',
      'uboThroughControl',
      'uboThroughOwnership',
      'ultimateParentCompany',
      'undefinedBeneficiary',
      'unincorporatedPartnership',
    ]),
    v.description(
      'Defines the relationship of the legal entity to the current legal entity.\n\nPossible value for individuals: **legalRepresentative**.\n\nPossible values for organizations: **director**, **signatory**, **trustOwnership**, **uboThroughOwnership**, **uboThroughControl**, **ultimateParentCompany**, or **immediateParentCompany**.\n\nPossible values for sole proprietorships: **soleProprietorship**.\n\nPossible value for trusts: **trust**.\n\nPossible values for trust members: **definedBeneficiary**, **protector**, **secondaryTrustee**, **settlor**, **uboThroughControl**, or **uboThroughOwnership**.\n\nPossible value for unincorporated partnership: **unincorporatedPartnership**.\n\nPossible values for unincorporated partnership members: **secondaryPartner**, **uboThroughControl**, **uboThroughOwnership**',
    ),
  ),
})

export type LegalEntityAssociationSchema = v.InferOutput<typeof LegalEntityAssociationSchema>

export const StockDataSchema = v.partial(
  v.strictObject({
    marketIdentifier: v.pipe(
      v.string(),
      v.description(
        "The four-digit [Market Identifier Code](https://en.wikipedia.org/wiki/Market_Identifier_Code) of the stock market where the organization's stocks are traded.",
      ),
    ),
    stockNumber: v.pipe(
      v.string(),
      v.description(
        'The 12-digit International Securities Identification Number (ISIN) of the company, without dashes (-).',
      ),
    ),
    tickerSymbol: v.pipe(v.string(), v.description('The stock ticker symbol.')),
  }),
)

export type StockDataSchema = v.InferOutput<typeof StockDataSchema>

export const TaxReportingClassificationSchema = v.partial(
  v.strictObject({
    businessType: v.pipe(
      v.picklist([
        'other',
        'listedPublicCompany',
        'subsidiaryOfListedPublicCompany',
        'governmentalOrganization',
        'internationalOrganization',
        'financialInstitution',
      ]),
      v.description(
        "The organization's business type.\n\nPossible values: **other**, **listedPublicCompany**, **subsidiaryOfListedPublicCompany**, **governmentalOrganization**, **internationalOrganization**, **financialInstitution**.",
      ),
    ),
    financialInstitutionNumber: v.pipe(
      v.string(),
      v.description(
        'The Global Intermediary Identification Number (GIIN) required for FATCA. Only required if the organization is a US financial institution and the `businessType` is **financialInstitution**.',
      ),
    ),
    mainSourceOfIncome: v.pipe(
      v.picklist([
        'businessOperation',
        'realEstateSales',
        'investmentInterestOrRoyalty',
        'propertyRental',
        'other',
      ]),
      v.description(
        "The organization's main source of income. Only required if `businessType` is **other**.\n\nPossible values: **businessOperation**, **realEstateSales**, **investmentInterestOrRoyalty**, **propertyRental**, **other**.",
      ),
    ),
    type: v.pipe(
      v.picklist([
        'nonFinancialNonReportable',
        'financialNonReportable',
        'nonFinancialActive',
        'nonFinancialPassive',
      ]),
      v.description(
        'The tax reporting classification type.\n\nPossible values: **nonFinancialNonReportable**, **financialNonReportable**, **nonFinancialActive**, **nonFinancialPassive**.',
      ),
    ),
  }),
)

export type TaxReportingClassificationSchema = v.InferOutput<
  typeof TaxReportingClassificationSchema
>

export const OrganizationSchema = v.strictObject({
  countryOfGoverningLaw: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      ),
    ),
  ),
  dateOfIncorporation: v.optional(
    v.pipe(
      v.string(),
      v.description('The date when the organization was incorporated in YYYY-MM-DD format.'),
    ),
  ),
  dateOfInitiationOfLegalProceeding: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required if the value of `statusOfLegalProceeding` is one of the following:\n\n**underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nThe date at which a legal proceeding was initiated, in **YYYY-MM-DD** format. Example: **2000-02-12**\n',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('Your description for the organization.')),
  ),
  doingBusinessAs: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The organization's trading name, if different from the registered legal name.",
      ),
    ),
  ),
  doingBusinessAsAbsent: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Set this to **true** if the organization or legal arrangement does not have a `Doing business as` name.',
      ),
    ),
  ),
  economicSector: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The sector of the economy the legal entity operates within, represented by a 2-4 digit code that may include a ".". Example: 45.11\n\nYou can locate economic sector codes for your area by referencing codes defined by the NACE (Nomenclature of Economic Activities) used in the European Union.\n',
      ),
    ),
  ),
  email: v.optional(v.pipe(v.string(), v.description('The email address of the legal entity.'))),
  financialReports: v.optional(
    v.pipe(
      v.array(FinancialReportSchema),
      v.description('The financial report information of the organization.'),
    ),
  ),
  globalLegalEntityIdentifier: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The global legal entity identifier for the organization.\n\nThis field is not required if the `registrationNumber` for the organization has been provided.',
      ),
    ),
  ),
  headOfficeIndicator: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Indicates that the registered business address is also the company's headquarters.",
      ),
    ),
  ),
  institutionalSector: v.optional(
    v.pipe(
      v.picklist([
        'nonFinancialCorporation',
        'centralBank',
        'creditInstitutions',
        'depositTakingCorporations',
        'moneyMarketFunds',
        'nonMMFInvestmentFunds',
        'financialVehicleCorporation',
        'otherFinancialIntermediaries',
        'financialAuxiliaries',
        'captiveFinancialInstitutionsAndMoneyLenders',
        'insuranceCorporations',
        'pensionFunds',
        'centralGovernment',
        'stateGovernment',
        'localGovernment',
        'socialSecurityFunds',
        'nonProfitInstitutionsServingHouseholds',
      ]),
      v.description('The institutional sector the organization operates within.'),
    ),
  ),
  legalForm: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The type of business entity as defined in the national legal system. Use a legal form listed within the accepted legal forms compiled by the Central Bank of Europe.\n',
      ),
    ),
  ),
  legalName: v.pipe(
    v.string(),
    v.description(
      "The organization's legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **\"**, **'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    ),
  ),
  phone: v.optional(
    v.pipe(PhoneNumberSchema, v.description('The phone number of the legal entity.')),
  ),
  principalPlaceOfBusiness: v.optional(
    v.pipe(
      AddressSchema,
      v.description(
        'The address where the organization operates from. Provide this if the principal place of business is different from the `registeredAddress`.',
      ),
    ),
  ),
  registeredAddress: v.pipe(
    AddressSchema,
    v.description(
      'The address of the organization registered at their registrar (such as the Chamber of Commerce). If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    ),
  ),
  registrationNumber: v.optional(
    v.pipe(v.string(), v.description("The organization's registration number.")),
  ),
  registrationNumberAbsent: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Set this to **true** if the organization does not have a registration number available. Only applicable for organizations in New Zealand, and incorporated partnerships and government organizations in Australia.',
      ),
    ),
  ),
  residentialAddressIndicator: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      ),
    ),
  ),
  statusOfLegalProceeding: v.optional(
    v.pipe(
      v.picklist([
        'noLegalActionsTaken',
        'underJudicialAdministration',
        'bankruptcyInsolvency',
        'otherLegalMeasures',
      ]),
      v.description(
        'The status of any current or past legal action taken against the legal entity.\n\nPossible values: **noLegalActionsTaken**, **underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nIf the value of this field is **noLegalActionsTaken**, then `dateOfInitiationOfLegalProceeding` is not required. Otherwise, it is required.\n',
      ),
    ),
  ),
  stockData: v.optional(
    v.pipe(
      StockDataSchema,
      v.description(
        "Information about the organization's publicly traded stock. Provide this object only if `type` is **listedPublicCompany**.",
      ),
    ),
  ),
  support: v.optional(
    v.pipe(
      SupportSchema,
      v.description(
        'Support information for the legal entity. Required if you have a platform setup.',
      ),
    ),
  ),
  taxInformation: v.optional(
    v.pipe(
      v.array(TaxInformationSchema),
      v.description('The tax information of the organization.'),
    ),
  ),
  taxReportingClassification: v.optional(
    v.pipe(
      TaxReportingClassificationSchema,
      v.description(
        'The tax reporting classification (FATCA/CRS self-certification) of the organization. Not required if your organization is US-based and requests business bank account capabilities.',
      ),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'associationIncorporated',
        'governmentalOrganization',
        'listedPublicCompany',
        'nonProfit',
        'partnershipIncorporated',
        'privateCompany',
      ]),
      v.description(
        'Type of organization.\n\nPossible values: **associationIncorporated**, **governmentalOrganization**, **listedPublicCompany**, **nonProfit**, **partnershipIncorporated**, **privateCompany**.',
      ),
    ),
  ),
  vatAbsenceReason: v.optional(
    v.pipe(
      v.picklist(['industryExemption', 'belowTaxThreshold']),
      v.description(
        'The reason the organization has not provided a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      ),
    ),
  ),
  vatNumber: v.optional(v.pipe(v.string(), v.description("The organization's VAT number."))),
  webData: v.optional(
    v.pipe(
      WebDataSchema,
      v.description('The website and app URL of the legal entity.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type OrganizationSchema = v.InferOutput<typeof OrganizationSchema>

export const SoleProprietorshipSchema = v.strictObject({
  countryOfGoverningLaw: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      ),
    ),
  ),
  dateOfIncorporation: v.optional(
    v.pipe(
      v.string(),
      v.description('The date when the legal arrangement was incorporated in YYYY-MM-DD format.'),
    ),
  ),
  doingBusinessAs: v.optional(
    v.pipe(v.string(), v.description('The registered name, if different from the `name`.')),
  ),
  doingBusinessAsAbsent: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
      ),
    ),
  ),
  financialReports: v.optional(
    v.pipe(
      v.array(FinancialReportSchema),
      v.description('The information from the financial report of the sole proprietorship.'),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    ),
  ),
  principalPlaceOfBusiness: v.optional(
    v.pipe(
      AddressSchema,
      v.description(
        'The business address. Required if the principal place of business is different from the `registeredAddress`.',
      ),
    ),
  ),
  registeredAddress: v.pipe(
    AddressSchema,
    v.description(
      'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    ),
  ),
  registrationNumber: v.optional(v.pipe(v.string(), v.description('The registration number.'))),
  residentialAddressIndicator: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      ),
    ),
  ),
  taxAbsent: v.optional(
    v.pipe(v.nullable(v.boolean()), v.description('The tax information is absent.')),
  ),
  taxInformation: v.optional(
    v.pipe(v.array(TaxInformationSchema), v.description('The tax information of the entity.')),
  ),
  vatAbsenceReason: v.optional(
    v.pipe(
      v.picklist(['industryExemption', 'belowTaxThreshold']),
      v.description(
        'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      ),
    ),
  ),
  vatNumber: v.optional(v.pipe(v.string(), v.description('The VAT number.'))),
})

export type SoleProprietorshipSchema = v.InferOutput<typeof SoleProprietorshipSchema>

export const TransferInstrumentReferenceSchema = v.strictObject({
  accountIdentifier: v.pipe(v.string(), v.description('The masked IBAN or bank account number.')),
  id: v.pipe(v.string(), v.description('The unique identifier of the resource.')),
  realLastFour: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Four last digits of the bank account number. If the transfer instrument is created using [instant bank account verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding), and it is a virtual bank account, these digits may be different from the last four digits of the masked account number.',
      ),
    ),
  ),
  trustedSource: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type TransferInstrumentReferenceSchema = v.InferOutput<
  typeof TransferInstrumentReferenceSchema
>

export const UndefinedBeneficiarySchema = v.partial(
  v.strictObject({
    description: v.pipe(v.string(), v.description('The details of the undefined beneficiary.')),
    reference: v.pipe(
      v.string(),
      v.description('The reference of the undefined beneficiary.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type UndefinedBeneficiarySchema = v.InferOutput<typeof UndefinedBeneficiarySchema>

export const TrustSchema = v.strictObject({
  countryOfGoverningLaw: v.pipe(
    v.string(),
    v.description(
      'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
    ),
  ),
  dateOfIncorporation: v.optional(
    v.pipe(
      v.string(),
      v.description('The date when the legal arrangement was incorporated in YYYY-MM-DD format.'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A short description about the trust. Only applicable for charitable trusts in New Zealand.',
      ),
    ),
  ),
  doingBusinessAs: v.optional(
    v.pipe(v.string(), v.description('The registered name, if different from the `name`.')),
  ),
  doingBusinessAsAbsent: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
      ),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    ),
  ),
  principalPlaceOfBusiness: v.optional(
    v.pipe(
      AddressSchema,
      v.description(
        'The business address. Required if the principal place of business is different from the `registeredAddress`.',
      ),
    ),
  ),
  registeredAddress: v.pipe(
    AddressSchema,
    v.description(
      'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    ),
  ),
  registrationNumber: v.optional(v.pipe(v.string(), v.description('The registration number.'))),
  residentialAddressIndicator: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      ),
    ),
  ),
  taxInformation: v.optional(
    v.pipe(v.array(TaxInformationSchema), v.description('The tax information of the entity.')),
  ),
  type: v.pipe(
    v.picklist([
      'businessTrust',
      'cashManagementTrust',
      'charitableTrust',
      'corporateUnitTrust',
      'deceasedEstate',
      'discretionaryTrust',
      'discretionaryInvestmentTrust',
      'discretionaryServicesManagementTrust',
      'discretionaryTradingTrust',
      'familyTrust',
      'firstHomeSaverAccountsTrust',
      'fixedTrust',
      'fixedUnitTrust',
      'hybridTrust',
      'listedPublicUnitTrust',
      'otherTrust',
      'pooledSuperannuationTrust',
      'publicTradingTrust',
      'unlistedPublicUnitTrust',
    ]),
    v.description(
      'Type of trust.\n\nSee possible values for trusts in [Australia](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-australia) and [New Zealand](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-new-zealand).',
    ),
  ),
  undefinedBeneficiaryInfo: v.optional(
    v.pipe(
      v.array(UndefinedBeneficiarySchema),
      v.description('The undefined beneficiary information of the entity.'),
    ),
  ),
  vatAbsenceReason: v.optional(
    v.pipe(
      v.picklist(['industryExemption', 'belowTaxThreshold']),
      v.description(
        'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      ),
    ),
  ),
  vatNumber: v.optional(v.pipe(v.string(), v.description('The VAT number.'))),
})

export type TrustSchema = v.InferOutput<typeof TrustSchema>

export const UnincorporatedPartnershipSchema = v.strictObject({
  countryOfGoverningLaw: v.pipe(
    v.string(),
    v.description(
      'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
    ),
  ),
  dateOfIncorporation: v.optional(
    v.pipe(
      v.string(),
      v.description('The date when the legal arrangement was incorporated in YYYY-MM-DD format.'),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('Short description about the Legal Arrangement.')),
  ),
  doingBusinessAs: v.optional(
    v.pipe(v.string(), v.description('The registered name, if different from the `name`.')),
  ),
  doingBusinessAsAbsent: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
      ),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    ),
  ),
  principalPlaceOfBusiness: v.optional(
    v.pipe(
      AddressSchema,
      v.description(
        'The business address. Required if the principal place of business is different from the `registeredAddress`.',
      ),
    ),
  ),
  registeredAddress: v.pipe(
    AddressSchema,
    v.description(
      'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    ),
  ),
  registrationNumber: v.optional(v.pipe(v.string(), v.description('The registration number.'))),
  residentialAddressIndicator: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      ),
    ),
  ),
  taxInformation: v.optional(
    v.pipe(v.array(TaxInformationSchema), v.description('The tax information of the entity.')),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'limitedPartnership',
        'generalPartnership',
        'familyPartnership',
        'commercialPartnership',
        'publicPartnership',
        'otherPartnership',
        'gbr',
        'gmbh',
        'kgaa',
        'cv',
        'vof',
        'maatschap',
        'privateFundLimitedPartnership',
        'businessTrustEntity',
        'businessPartnership',
        'limitedLiabilityPartnership',
        'eg',
        'cooperative',
        'vos',
        'comunidadDeBienes',
        'herenciaYacente',
        'comunidadDePropietarios',
        'sep',
        'sca',
        'bt',
        'kkt',
        'scs',
        'snc',
      ]),
      v.description(
        'Type of Partnership.\n\nPossible values:\n*  **limitedPartnership**\n*  **generalPartnership**\n*  **familyPartnership**\n*  **commercialPartnership**\n*  **publicPartnership**\n*  **otherPartnership**\n*  **gbr**\n*  **gmbh**\n*  **kgaa**\n*  **cv**\n*  **vof**\n*  **maatschap**\n*  **privateFundLimitedPartnership**\n*  **businessTrustEntity**\n*  **businessPartnership**\n*  **limitedLiabilityPartnership**\n*  **eg**\n*  **cooperative**\n*  **vos**\n*  **comunidadDeBienes**\n*  **herenciaYacente**\n*  **comunidadDePropietarios**\n*  **sep**\n*  **sca**\n*  **bt**\n*  **kkt**\n*  **scs**\n*  **snc**\n\n',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  vatAbsenceReason: v.optional(
    v.pipe(
      v.picklist(['industryExemption', 'belowTaxThreshold']),
      v.description(
        'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      ),
    ),
  ),
  vatNumber: v.optional(v.pipe(v.string(), v.description('The VAT number.'))),
})

export type UnincorporatedPartnershipSchema = v.InferOutput<typeof UnincorporatedPartnershipSchema>

export const VerificationDeadlineSchema = v.strictObject({
  capabilities: v.pipe(
    v.array(
      v.picklist([
        'acceptExternalFunding',
        'acceptPspFunding',
        'acceptTransactionInRestrictedCountries',
        'acceptTransactionInRestrictedCountriesCommercial',
        'acceptTransactionInRestrictedCountriesConsumer',
        'acceptTransactionInRestrictedIndustries',
        'acceptTransactionInRestrictedIndustriesCommercial',
        'acceptTransactionInRestrictedIndustriesConsumer',
        'acquiring',
        'atmWithdrawal',
        'atmWithdrawalCommercial',
        'atmWithdrawalConsumer',
        'atmWithdrawalInRestrictedCountries',
        'atmWithdrawalInRestrictedCountriesCommercial',
        'atmWithdrawalInRestrictedCountriesConsumer',
        'authorisedPaymentInstrumentUser',
        'getGrantOffers',
        'issueBankAccount',
        'issueCard',
        'issueCardCommercial',
        'issueCardConsumer',
        'issueChargeCard',
        'issueChargeCardCommercial',
        'issueCreditLimit',
        'localAcceptance',
        'payout',
        'payoutToTransferInstrument',
        'processing',
        'receiveFromBalanceAccount',
        'receiveFromPlatformPayments',
        'receiveFromThirdParty',
        'receiveFromTransferInstrument',
        'receiveGrants',
        'receivePayments',
        'sendToBalanceAccount',
        'sendToThirdParty',
        'sendToTransferInstrument',
        'thirdPartyFunding',
        'useCard',
        'useCardCommercial',
        'useCardConsumer',
        'useCardInRestrictedCountries',
        'useCardInRestrictedCountriesCommercial',
        'useCardInRestrictedCountriesConsumer',
        'useCardInRestrictedIndustries',
        'useCardInRestrictedIndustriesCommercial',
        'useCardInRestrictedIndustriesConsumer',
        'useChargeCard',
        'useChargeCardCommercial',
        'withdrawFromAtm',
        'withdrawFromAtmCommercial',
        'withdrawFromAtmConsumer',
        'withdrawFromAtmInRestrictedCountries',
        'withdrawFromAtmInRestrictedCountriesCommercial',
        'withdrawFromAtmInRestrictedCountriesConsumer',
      ]),
    ),
    v.description(
      'The list of capabilities that will be disallowed if information is not reviewed by the time of the deadline',
    ),
    v.metadata({ readOnly: true }),
  ),
  entityIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The unique identifiers of the legal entity or supporting entities that the deadline applies to',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  expiresAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date that verification is due by before capabilities are disallowed.'),
    v.metadata({ readOnly: true }),
  ),
})

export type VerificationDeadlineSchema = v.InferOutput<typeof VerificationDeadlineSchema>

export const LegalEntitySchema = v.strictObject({
  capabilities: v.optional(
    v.pipe(
      v.record(v.string(), LegalEntityCapabilitySchema),
      v.description(
        'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      ),
    ),
  ),
  documentDetails: v.optional(
    v.pipe(
      v.array(DocumentReferenceSchema),
      v.description('List of documents uploaded for the legal entity.'),
    ),
  ),
  documents: v.optional(
    v.pipe(
      v.array(EntityReferenceSchema),
      v.description('List of documents uploaded for the legal entity.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  entityAssociations: v.optional(
    v.pipe(
      v.array(LegalEntityAssociationSchema),
      v.description(
        'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      ),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the legal entity.'),
    v.metadata({ readOnly: true }),
  ),
  individual: v.optional(
    v.pipe(
      IndividualSchema,
      v.description('Information about the individual. Required if `type` is **individual**.'),
    ),
  ),
  organization: v.optional(
    v.pipe(
      OrganizationSchema,
      v.description('Information about the organization. Required if `type` is **organization**.'),
    ),
  ),
  problems: v.optional(
    v.pipe(
      v.array(CapabilityProblemSchema),
      v.description('List of verification errors related to capabilities for the legal entity.'),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the legal entity, maximum 150 characters.'),
    ),
  ),
  soleProprietorship: v.optional(
    v.pipe(
      SoleProprietorshipSchema,
      v.description(
        'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
      ),
    ),
  ),
  transferInstruments: v.optional(
    v.pipe(
      v.array(TransferInstrumentReferenceSchema),
      v.description('List of transfer instruments that the legal entity owns.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  trust: v.optional(
    v.pipe(
      TrustSchema,
      v.description('Information about the trust. Required if `type` is **trust**.'),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'individual',
        'organization',
        'soleProprietorship',
        'trust',
        'unincorporatedPartnership',
      ]),
      v.description(
        'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
      ),
    ),
  ),
  unincorporatedPartnership: v.optional(
    v.pipe(
      UnincorporatedPartnershipSchema,
      v.description(
        'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
      ),
    ),
  ),
  verificationDeadlines: v.optional(
    v.pipe(
      v.array(VerificationDeadlineSchema),
      v.description(
        'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  verificationPlan: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      ),
    ),
  ),
})

export type LegalEntitySchema = v.InferOutput<typeof LegalEntitySchema>

export const LegalEntityInfoSchema = v.partial(
  v.strictObject({
    capabilities: v.pipe(
      v.record(v.string(), LegalEntityCapabilitySchema),
      v.description(
        'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      ),
    ),
    entityAssociations: v.pipe(
      v.array(LegalEntityAssociationSchema),
      v.description(
        'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      ),
    ),
    individual: v.pipe(
      IndividualSchema,
      v.description('Information about the individual. Required if `type` is **individual**.'),
    ),
    organization: v.pipe(
      OrganizationSchema,
      v.description('Information about the organization. Required if `type` is **organization**.'),
    ),
    reference: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the legal entity, maximum 150 characters.'),
    ),
    soleProprietorship: v.pipe(
      SoleProprietorshipSchema,
      v.description(
        'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
      ),
    ),
    trust: v.pipe(
      TrustSchema,
      v.description('Information about the trust. Required if `type` is **trust**.'),
    ),
    type: v.pipe(
      v.picklist([
        'individual',
        'organization',
        'soleProprietorship',
        'trust',
        'unincorporatedPartnership',
      ]),
      v.description(
        'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
      ),
    ),
    unincorporatedPartnership: v.pipe(
      UnincorporatedPartnershipSchema,
      v.description(
        'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
      ),
    ),
    verificationPlan: v.pipe(
      v.string(),
      v.description(
        'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      ),
    ),
  }),
)

export type LegalEntityInfoSchema = v.InferOutput<typeof LegalEntityInfoSchema>

export const LegalEntityInfoRequiredTypeSchema = v.strictObject({
  capabilities: v.optional(
    v.pipe(
      v.record(v.string(), LegalEntityCapabilitySchema),
      v.description(
        'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      ),
    ),
  ),
  entityAssociations: v.optional(
    v.pipe(
      v.array(LegalEntityAssociationSchema),
      v.description(
        'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      ),
    ),
  ),
  individual: v.optional(
    v.pipe(
      IndividualSchema,
      v.description('Information about the individual. Required if `type` is **individual**.'),
    ),
  ),
  organization: v.optional(
    v.pipe(
      OrganizationSchema,
      v.description('Information about the organization. Required if `type` is **organization**.'),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the legal entity, maximum 150 characters.'),
    ),
  ),
  soleProprietorship: v.optional(
    v.pipe(
      SoleProprietorshipSchema,
      v.description(
        'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
      ),
    ),
  ),
  trust: v.optional(
    v.pipe(
      TrustSchema,
      v.description('Information about the trust. Required if `type` is **trust**.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
      'individual',
      'organization',
      'soleProprietorship',
      'trust',
      'unincorporatedPartnership',
    ]),
    v.description(
      'The type of legal entity.\n\n Possible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
    ),
  ),
  unincorporatedPartnership: v.optional(
    v.pipe(
      UnincorporatedPartnershipSchema,
      v.description(
        'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
      ),
    ),
  ),
  verificationPlan: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      ),
    ),
  ),
})

export type LegalEntityInfoRequiredTypeSchema = v.InferOutput<
  typeof LegalEntityInfoRequiredTypeSchema
>

export const OnboardingLinkSchema = v.partial(
  v.strictObject({
    url: v.pipe(
      v.string(),
      v.description(
        'The URL of the hosted onboarding page where you need to redirect your user. This URL:\n\n - Expires after 4 minutes.\n\n- Can only be used once.\n\n- Can only be clicked once by the user.\n\nIf the link expires, you need to create a new link.',
      ),
    ),
  }),
)

export type OnboardingLinkSchema = v.InferOutput<typeof OnboardingLinkSchema>

export const OnboardingLinkSettingsSchema = v.partial(
  v.strictObject({
    acceptedCountries: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of countries the user can choose from in hosted onboarding when `editPrefilledCountry` is allowed.\n\nThe value must be in the two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code format.\n\nThe array is empty by default, allowing all [countries and regions supported by hosted onboarding](https://docs.adyen.com/platforms/onboard-users/#hosted-onboarding).',
      ),
    ),
    allowBankAccountFormatSelection: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **false**\n\nIndicates if the user can select the format for their payout account (if applicable).',
      ),
    ),
    allowDebugUi: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **true**\n\nIndicates whether the debug user interface (UI) is enabled. The debug UI provides information for your support staff to diagnose and resolve user issues during onboarding. It can be accessed using a keyboard shortcut.',
      ),
    ),
    allowIntraRegionCrossBorderPayout: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **false**\n\nIndicates if the user can select a payout account in a different EU/EEA location (including Switzerland and the UK) than the location of their legal entity.',
      ),
    ),
    changeLegalEntityType: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **true**\n\nIndicates if the user can change their legal entity type.',
      ),
    ),
    editPrefilledCountry: v.pipe(
      v.boolean(),
      v.description(
        "Default value: **true**\n\nIndicates if the user can change the country of their legal entity's address, for example the registered address of an organization.",
      ),
    ),
    enforceLegalAge: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **false**\n\nIndicates if only users above the age of 18 can be onboarded.',
      ),
    ),
    hideOnboardingIntroductionIndividual: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the individual legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      ),
    ),
    hideOnboardingIntroductionOrganization: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the organization legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      ),
    ),
    hideOnboardingIntroductionSoleProprietor: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the sole proprietorship legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      ),
    ),
    hideOnboardingIntroductionTrust: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the trust legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      ),
    ),
    instantBankVerification: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **true**\n\nIndicates if the user can initiate the verification process through open banking providers, like Plaid or Tink.',
      ),
    ),
    requirePciSignEcomMoto: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **ecomMoto** sales channel type.',
      ),
    ),
    requirePciSignEcommerce: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **eCommerce** sales channel type.',
      ),
    ),
    requirePciSignPos: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **pos** sales channel type.',
      ),
    ),
    requirePciSignPosMoto: v.pipe(
      v.boolean(),
      v.description(
        'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **posMoto** sales channel type.',
      ),
    ),
    transferInstrumentLimit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The maximum number of transfer instruments the user can create.'),
    ),
  }),
)

export type OnboardingLinkSettingsSchema = v.InferOutput<typeof OnboardingLinkSettingsSchema>

export const OnboardingLinkInfoSchema = v.partial(
  v.strictObject({
    locale: v.pipe(
      v.string(),
      v.description(
        'The language that will be used for the page, specified by a combination of two letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language and [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes. See possible valuesfor [marketplaces](https://docs.adyen.com/marketplaces/onboard-users/hosted#supported-languages) or [platforms](https://docs.adyen.com/platforms/onboard-users/hosted#supported-languages). \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.',
      ),
    ),
    redirectUrl: v.pipe(
      v.string(),
      v.description('The URL where the user is redirected after they complete hosted onboarding.'),
    ),
    settings: v.pipe(
      OnboardingLinkSettingsSchema,
      v.description(
        'Key-value pairs indicating the settings for the hosted onboarding page. The key represents a specific setting.',
      ),
    ),
    themeId: v.pipe(
      v.string(),
      v.description('The unique identifier of the hosted onboarding theme.'),
    ),
  }),
)

export type OnboardingLinkInfoSchema = v.InferOutput<typeof OnboardingLinkInfoSchema>

export const OnboardingThemeSchema = v.strictObject({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The creation date of the theme.'),
  ),
  description: v.optional(v.pipe(v.string(), v.description('The description of the theme.'))),
  id: v.pipe(v.string(), v.description('The unique identifier of the theme.')),
  properties: v.pipe(
    v.record(v.string(), v.string()),
    v.description('The properties of the theme.'),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the theme was last updated.'),
    ),
  ),
})

export type OnboardingThemeSchema = v.InferOutput<typeof OnboardingThemeSchema>

export const OnboardingThemesSchema = v.strictObject({
  next: v.optional(
    v.pipe(v.string(), v.description('The next page. Only present if there is a next page.')),
  ),
  previous: v.optional(
    v.pipe(
      v.string(),
      v.description('The previous page. Only present if there is a previous page.'),
    ),
  ),
  themes: v.pipe(v.array(OnboardingThemeSchema), v.description('List of onboarding themes.')),
})

export type OnboardingThemesSchema = v.InferOutput<typeof OnboardingThemesSchema>

export const PciSigningRequestSchema = v.strictObject({
  pciTemplateReferences: v.pipe(
    v.array(v.string()),
    v.description('The array of Adyen-generated unique identifiers for the questionnaires.'),
  ),
  signedBy: v.pipe(
    v.string(),
    v.description(
      'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signs the PCI questionnaire.',
    ),
  ),
})

export type PciSigningRequestSchema = v.InferOutput<typeof PciSigningRequestSchema>

export const PciSigningResponseSchema = v.partial(
  v.strictObject({
    pciQuestionnaireIds: v.pipe(
      v.array(v.string()),
      v.description('The unique identifiers of the signed PCI documents.'),
    ),
    signedBy: v.pipe(
      v.string(),
      v.description(
        'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signed the PCI questionnaire.',
      ),
    ),
  }),
)

export type PciSigningResponseSchema = v.InferOutput<typeof PciSigningResponseSchema>

export const ServiceErrorSchema = v.partial(
  v.strictObject({
    errorCode: v.pipe(v.string(), v.description('The error code mapped to the error message.')),
    errorType: v.pipe(v.string(), v.description('The category of the error.')),
    message: v.pipe(v.string(), v.description('A short explanation of the issue.')),
    pspReference: v.pipe(v.string(), v.description('The PSP reference of the payment.')),
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The HTTP response status.'),
    ),
  }),
)

export type ServiceErrorSchema = v.InferOutput<typeof ServiceErrorSchema>

export const SetTaxElectronicDeliveryConsentRequestSchema = v.partial(
  v.strictObject({
    US1099k: v.pipe(
      v.boolean(),
      v.description('Consent to electronically deliver tax form US1099-K.'),
    ),
  }),
)

export type SetTaxElectronicDeliveryConsentRequestSchema = v.InferOutput<
  typeof SetTaxElectronicDeliveryConsentRequestSchema
>

export const TransferInstrumentSchema = v.strictObject({
  bankAccount: v.pipe(
    BankAccountInfoSchema,
    v.description("Contains information about the legal entity's bank account."),
  ),
  capabilities: v.optional(
    v.pipe(
      v.record(v.string(), SupportingEntityCapabilitySchema),
      v.description('List of capabilities for this transfer instrument.'),
    ),
  ),
  documentDetails: v.optional(
    v.pipe(
      v.array(DocumentReferenceSchema),
      v.description('List of documents uploaded for the transfer instrument.'),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the transfer instrument.'),
    v.metadata({ readOnly: true }),
  ),
  legalEntityId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
    ),
  ),
  problems: v.optional(
    v.pipe(
      v.array(CapabilityProblemSchema),
      v.description(
        'The verification errors related to capabilities for this transfer instrument.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['bankAccount', 'recurringDetail']),
    v.description('The type of transfer instrument.\n\nPossible value: **bankAccount**.'),
  ),
})

export type TransferInstrumentSchema = v.InferOutput<typeof TransferInstrumentSchema>

export const TransferInstrumentInfoSchema = v.strictObject({
  bankAccount: v.pipe(
    BankAccountInfoSchema,
    v.description("Contains information about the legal entity's bank account."),
  ),
  legalEntityId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
    ),
  ),
  type: v.pipe(
    v.picklist(['bankAccount', 'recurringDetail']),
    v.description('The type of transfer instrument.\n\nPossible value: **bankAccount**.'),
  ),
})

export type TransferInstrumentInfoSchema = v.InferOutput<typeof TransferInstrumentInfoSchema>

export const VerificationErrorsSchema = v.partial(
  v.strictObject({
    problems: v.pipe(
      v.array(CapabilityProblemSchema),
      v.description('List of the verification errors.'),
    ),
  }),
)

export type VerificationErrorsSchema = v.InferOutput<typeof VerificationErrorsSchema>

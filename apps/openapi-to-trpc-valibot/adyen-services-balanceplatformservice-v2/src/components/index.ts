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

export const AmountSchema = v.object({
  currency: v.pipe(
    v.string(),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    ),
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
    v.description(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
  ),
})

export type AmountSchema = v.InferOutput<typeof AmountSchema>

export const CapabilitySettingsSchema = v.partial(
  v.strictObject({
    amountPerIndustry: v.pipe(v.record(v.string(), AmountSchema), v.description('')),
    authorizedCardUsers: v.pipe(v.boolean(), v.description('')),
    fundingSource: v.pipe(v.array(v.picklist(['credit', 'debit', 'prepaid'])), v.description('')),
    interval: v.pipe(v.picklist(['daily', 'monthly', 'weekly']), v.description('')),
    maxAmount: v.pipe(AmountSchema, v.description('')),
  }),
)

export type CapabilitySettingsSchema = v.InferOutput<typeof CapabilitySettingsSchema>

export const CapabilityProblemEntityRecursiveSchema = v.partial(
  v.strictObject({
    documents: v.pipe(
      v.array(v.string()),
      v.description(
        'List of document IDs to which the verification errors related to the capabilities correspond to.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the entity.')),
    type: v.pipe(
      v.picklist(['BankAccount', 'Document', 'LegalEntity']),
      v.description(
        'Type of entity. \n\nPossible values: **LegalEntity**, **BankAccount**, **Document**.',
      ),
    ),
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
        'List of document IDs to which the verification errors related to the capabilities correspond to.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the entity.')),
    owner: v.pipe(
      CapabilityProblemEntityRecursiveSchema,
      v.description('Contains details about the owner of the entity that has an error.'),
    ),
    type: v.pipe(
      v.picklist(['BankAccount', 'Document', 'LegalEntity']),
      v.description(
        'Type of entity. \n\nPossible values: **LegalEntity**, **BankAccount**, **Document**.',
      ),
    ),
  }),
)

export type CapabilityProblemEntitySchema = v.InferOutput<typeof CapabilityProblemEntitySchema>

export const RemediatingActionSchema = v.partial(
  v.strictObject({
    code: v.pipe(v.string(), v.description('The remediating action code.')),
    message: v.pipe(
      v.string(),
      v.description('A description of how you can resolve the verification error.'),
    ),
  }),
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
      v.description('Contains the capabilities that the verification error applies to.'),
    ),
    code: v.pipe(v.string(), v.description('The verification error code.')),
    message: v.pipe(v.string(), v.description('A description of the error.')),
    type: v.pipe(
      v.picklist(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus']),
      v.description(
        'The type of error.\n\n\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **dataReview**\n\n',
      ),
    ),
    remediatingActions: v.pipe(
      v.array(RemediatingActionSchema),
      v.description('Contains the actions that you can take to resolve the verification error.'),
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
      v.description('Contains the capabilities that the verification error applies to.'),
    ),
    code: v.pipe(v.string(), v.description('The verification error code.')),
    message: v.pipe(v.string(), v.description('A description of the error.')),
    remediatingActions: v.pipe(
      v.array(RemediatingActionSchema),
      v.description('Contains the actions that you can take to resolve the verification error.'),
    ),
    subErrors: v.pipe(
      v.array(VerificationErrorRecursiveSchema),
      v.description('Contains more granular information about the verification error.'),
    ),
    type: v.pipe(
      v.picklist(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus']),
      v.description(
        'The type of error.\n\n\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **dataReview**\n\n',
      ),
    ),
  }),
)

export type VerificationErrorSchema = v.InferOutput<typeof VerificationErrorSchema>

export const CapabilityProblemSchema = v.partial(
  v.strictObject({
    entity: v.pipe(
      CapabilityProblemEntitySchema,
      v.description('Contains the type of the entity and the corresponding ID.'),
    ),
    verificationErrors: v.pipe(
      v.array(VerificationErrorSchema),
      v.description('Contains information about the verification error.'),
    ),
  }),
)

export type CapabilityProblemSchema = v.InferOutput<typeof CapabilityProblemSchema>

export const AccountSupportingEntityCapabilitySchema = v.partial(
  v.strictObject({
    allowed: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the supporting entity capability is allowed. Adyen sets this to **true** if the verification is successful and the account holder is permitted to use the capability.',
      ),
      v.metadata({ readOnly: true }),
    ),
    allowedLevel: v.pipe(
      v.picklist(['high', 'low', 'medium', 'notApplicable']),
      v.description(
        'The capability level that is allowed for the account holder.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
      ),
      v.metadata({ readOnly: true }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the capability is enabled. If **false**, the capability is temporarily disabled for the account holder.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The ID of the supporting entity.'),
      v.metadata({ readOnly: true }),
    ),
    requested: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the capability is requested. To check whether the account holder is permitted to use the capability, refer to the `allowed` field.',
      ),
    ),
    requestedLevel: v.pipe(
      v.picklist(['high', 'low', 'medium', 'notApplicable']),
      v.description(
        'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
      ),
    ),
    verificationStatus: v.pipe(
      v.picklist(['invalid', 'pending', 'rejected', 'valid']),
      v.description(
        'The status of the verification checks for the supporting entity capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type AccountSupportingEntityCapabilitySchema = v.InferOutput<
  typeof AccountSupportingEntityCapabilitySchema
>

export const AccountHolderCapabilitySchema = v.partial(
  v.strictObject({
    allowed: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful and the account holder is permitted to use the capability.',
      ),
      v.metadata({ readOnly: true }),
    ),
    allowedLevel: v.pipe(
      v.picklist(['high', 'low', 'medium', 'notApplicable']),
      v.description(
        'The capability level that is allowed for the account holder.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
      ),
      v.metadata({ readOnly: true }),
    ),
    allowedSettings: v.pipe(
      CapabilitySettingsSchema,
      v.description(
        'A JSON object containing the settings that are allowed for the account holder.',
      ),
      v.metadata({ readOnly: true }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the capability is enabled. If **false**, the capability is temporarily disabled for the account holder.',
      ),
    ),
    problems: v.pipe(
      v.array(CapabilityProblemSchema),
      v.description(
        'Contains verification errors and the actions that you can take to resolve them.',
      ),
      v.metadata({ readOnly: true }),
    ),
    requested: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the capability is requested. To check whether the account holder is permitted to use the capability, refer to the `allowed` field.',
      ),
    ),
    requestedLevel: v.pipe(
      v.picklist(['high', 'low', 'medium', 'notApplicable']),
      v.description(
        'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
      ),
    ),
    requestedSettings: v.pipe(
      CapabilitySettingsSchema,
      v.description(
        'A JSON object containing the settings that were requested for the account holder.',
      ),
      v.metadata({ readOnly: true }),
    ),
    transferInstruments: v.pipe(
      v.array(AccountSupportingEntityCapabilitySchema),
      v.description(
        'Contains the status of the transfer instruments associated with this capability. ',
      ),
      v.metadata({ readOnly: true }),
    ),
    verificationStatus: v.pipe(
      v.picklist(['invalid', 'pending', 'rejected', 'valid']),
      v.description(
        'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type AccountHolderCapabilitySchema = v.InferOutput<typeof AccountHolderCapabilitySchema>

export const AddressSchema = v.strictObject({
  city: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(3000)),
    v.description('The name of the city. Maximum length: 3000 characters.'),
  ),
  country: v.pipe(
    v.string(),
    v.description(
      "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    ),
  ),
  houseNumberOrName: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(3000)),
    v.description('The number or name of the house. Maximum length: 3000 characters.'),
  ),
  postalCode: v.pipe(
    v.string(),
    v.description(
      'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    ),
  ),
  stateOrProvince: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      ),
    ),
  ),
  street: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(3000)),
    v.description(
      'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    ),
  ),
})

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const PhoneSchema = v.strictObject({
  number: v.pipe(
    v.string(),
    v.description(
      'The full phone number provided as a single string. \nFor example, **"0031 6 11 22 33 44"**, **"+316/1122-3344"**, \n\n or **"(0031) 611223344"**.',
    ),
  ),
  type: v.pipe(
    v.picklist(['landline', 'mobile']),
    v.description('Type of phone number.\nPossible values: \n**Landline**, **Mobile**.\n'),
  ),
})

export type PhoneSchema = v.InferOutput<typeof PhoneSchema>

export const ContactDetailsSchema = v.pipe(
  v.strictObject({
    address: v.pipe(AddressSchema, v.description('The address of the account holder.')),
    email: v.pipe(v.string(), v.description('The email address of the account holder.')),
    phone: v.pipe(PhoneSchema, v.description('The phone number of the account holder.')),
    webAddress: v.optional(
      v.pipe(v.string(), v.description("The URL of the account holder's website.")),
    ),
  }),
  v.metadata({ deprecated: true }),
)

export type ContactDetailsSchema = v.InferOutput<typeof ContactDetailsSchema>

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
    v.description('The names of the capabilities to be disallowed.'),
    v.metadata({ readOnly: true }),
  ),
  entityIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The unique identifiers of the bank account(s) that the deadline applies to'),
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

export const AccountHolderSchema = v.strictObject({
  balancePlatform: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
      ),
    ),
  ),
  capabilities: v.optional(
    v.pipe(
      v.record(v.string(), AccountHolderCapabilitySchema),
      v.description(
        'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      ),
    ),
  ),
  contactDetails: v.optional(
    v.pipe(
      ContactDetailsSchema,
      v.description('Contact details of the account holder.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description for the account holder.'),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the account holder.'),
    v.metadata({ readOnly: true }),
  ),
  legalEntityId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) associated with the account holder. Adyen performs a verification process against the legal entity of the account holder.',
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      ),
    ),
  ),
  migratedAccountHolderCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the migrated account holder in the classic integration.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  primaryBalanceAccount: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the account holder.'),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'closed', 'suspended']),
      v.description(
        'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
      ),
    ),
  ),
  timeZone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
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
})

export type AccountHolderSchema = v.InferOutput<typeof AccountHolderSchema>

export const AccountHolderInfoSchema = v.strictObject({
  balancePlatform: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
      ),
    ),
  ),
  capabilities: v.optional(
    v.pipe(
      v.record(v.string(), AccountHolderCapabilitySchema),
      v.description(
        'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      ),
    ),
  ),
  contactDetails: v.optional(
    v.pipe(
      ContactDetailsSchema,
      v.description('Contact details of the account holder.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description for the account holder.'),
    ),
  ),
  legalEntityId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) associated with the account holder. Adyen performs a verification process against the legal entity of the account holder.',
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      ),
    ),
  ),
  migratedAccountHolderCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the migrated account holder in the classic integration.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the account holder.'),
    ),
  ),
  timeZone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      ),
    ),
  ),
})

export type AccountHolderInfoSchema = v.InferOutput<typeof AccountHolderInfoSchema>

export const AccountHolderUpdateRequestSchema = v.partial(
  v.strictObject({
    balancePlatform: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
      ),
    ),
    capabilities: v.pipe(
      v.record(v.string(), AccountHolderCapabilitySchema),
      v.description(
        'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      ),
    ),
    contactDetails: v.pipe(
      ContactDetailsSchema,
      v.description('Contact details of the account holder.'),
      v.metadata({ deprecated: true }),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description for the account holder.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      ),
    ),
    migratedAccountHolderCode: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the migrated account holder in the classic integration.',
      ),
      v.metadata({ readOnly: true }),
    ),
    primaryBalanceAccount: v.pipe(
      v.string(),
      v.description(
        "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
      ),
    ),
    reference: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the account holder.'),
    ),
    status: v.pipe(
      v.picklist(['active', 'closed', 'suspended']),
      v.description(
        'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
      ),
    ),
    timeZone: v.pipe(
      v.string(),
      v.description(
        'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      ),
    ),
    verificationDeadlines: v.pipe(
      v.array(VerificationDeadlineSchema),
      v.description(
        'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type AccountHolderUpdateRequestSchema = v.InferOutput<
  typeof AccountHolderUpdateRequestSchema
>

export const ActiveNetworkTokensRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of tokens.'),
    ),
  ),
})

export type ActiveNetworkTokensRestrictionSchema = v.InferOutput<
  typeof ActiveNetworkTokensRestrictionSchema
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

export const AdditionalBankIdentificationRequirementSchema = v.strictObject({
  additionalBankIdentificationType: v.optional(
    v.pipe(
      v.picklist(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber']),
      v.description(
        'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the additional bank identification requirement.'),
    ),
  ),
  type: v.pipe(
    v.optional(
      v.literal('additionalBankIdentificationRequirement'),
      'additionalBankIdentificationRequirement',
    ),
    v.description('**additionalBankIdentificationRequirement**'),
  ),
})

export type AdditionalBankIdentificationRequirementSchema = v.InferOutput<
  typeof AdditionalBankIdentificationRequirementSchema
>

export const AddressRequirementSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Specifies the required address related fields for a particular route.'),
    ),
  ),
  requiredAddressFields: v.optional(
    v.pipe(
      v.array(v.picklist(['city', 'country', 'line1', 'postalCode', 'stateOrProvince'])),
      v.description('List of address fields.'),
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('addressRequirement'), 'addressRequirement'),
    v.description('**addressRequirement**'),
  ),
})

export type AddressRequirementSchema = v.InferOutput<typeof AddressRequirementSchema>

export const AmountMinMaxRequirementSchema = v.strictObject({
  description: v.optional(
    v.pipe(v.string(), v.description('Specifies the eligible amounts for a particular route.')),
  ),
  max: v.optional(
    v.pipe(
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
      v.description('Maximum amount.'),
    ),
  ),
  min: v.optional(
    v.pipe(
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
      v.description('Minimum amount.'),
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('amountMinMaxRequirement'), 'amountMinMaxRequirement'),
    v.description('**amountMinMaxRequirement**'),
  ),
})

export type AmountMinMaxRequirementSchema = v.InferOutput<typeof AmountMinMaxRequirementSchema>

export const AmountNonZeroDecimalsRequirementSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies for which routes the amount in a transfer request must have no non-zero decimal places, so the transfer can only be processed if the amount consists of round numbers.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('amountNonZeroDecimalsRequirement'), 'amountNonZeroDecimalsRequirement'),
    v.description('**amountNonZeroDecimalsRequirement**'),
  ),
})

export type AmountNonZeroDecimalsRequirementSchema = v.InferOutput<
  typeof AmountNonZeroDecimalsRequirementSchema
>

export const AssociationDelegatedAuthenticationDataSchema = v.strictObject({
  sdkOutput: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(20000)),
    v.description(
      'A base64-encoded block with the data required to authenticate the request. You obtain this information by using our authentication SDK.',
    ),
  ),
})

export type AssociationDelegatedAuthenticationDataSchema = v.InferOutput<
  typeof AssociationDelegatedAuthenticationDataSchema
>

export const AssociationFinaliseRequestSchema = v.strictObject({
  ids: v.pipe(
    v.array(v.string()),
    v.description(
      'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
    ),
  ),
  strongCustomerAuthentication: v.pipe(
    AssociationDelegatedAuthenticationDataSchema,
    v.description(
      'Contains authentication information required to associate the resource with the SCA device.',
    ),
  ),
  type: v.pipe(
    v.literal('PaymentInstrument'),
    v.description(
      'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
    ),
  ),
})

export type AssociationFinaliseRequestSchema = v.InferOutput<
  typeof AssociationFinaliseRequestSchema
>

export const AssociationFinaliseResponseSchema = v.strictObject({
  deviceId: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the SCA device you associated with a resource.'),
    ),
  ),
  ids: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of unique identifiers of the resources that you associated with the SCA device.',
      ),
    ),
  ),
  type: v.pipe(
    v.literal('PAYMENT_INSTRUMENT'),
    v.description('The type of resource that you associated with the SCA device.'),
  ),
})

export type AssociationFinaliseResponseSchema = v.InferOutput<
  typeof AssociationFinaliseResponseSchema
>

export const AssociationInitiateRequestSchema = v.strictObject({
  ids: v.pipe(
    v.array(v.string()),
    v.description(
      'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
    ),
  ),
  type: v.pipe(
    v.literal('PaymentInstrument'),
    v.description(
      'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
    ),
  ),
})

export type AssociationInitiateRequestSchema = v.InferOutput<
  typeof AssociationInitiateRequestSchema
>

export const AssociationInitiateResponseSchema = v.partial(
  v.strictObject({
    sdkInput: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20000)),
      v.description(
        'A string that you must pass to the authentication SDK to continue with the association process.',
      ),
    ),
  }),
)

export type AssociationInitiateResponseSchema = v.InferOutput<
  typeof AssociationInitiateResponseSchema
>

export const AuthenticationSchema = v.partial(
  v.strictObject({
    email: v.pipe(
      v.string(),
      v.description('The email address where the one-time password (OTP) is sent.'),
    ),
    password: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
      v.description(
        'The password used for 3D Secure password-based authentication. The value must be between 1 to 30 characters and must only contain the following supported characters.\n\n* Characters between **a-z**, **A-Z**, and **0-9**\n\n* Special characters: **äöüßÄÖÜ+-*/ç%()=?!~#\'",;:$&àùòâôûáúó**',
      ),
    ),
    phone: v.pipe(
      PhoneSchema,
      v.description(
        'The phone number where the one-time password (OTP) is sent.\n\nThis object must have:\n\n* A `type` set to **mobile**.\n\n* A `number` with a valid country code.\n\n* A `number` with more than 4 digits, excluding the country code.\n\n>Make sure to verify that the card user owns the phone number.',
      ),
    ),
  }),
)

export type AuthenticationSchema = v.InferOutput<typeof AuthenticationSchema>

export const BRLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
    v.description('The bank account number, without separators or whitespace.'),
  ),
  bankCode: v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description('The 3-digit bank code, with leading zeros.'),
  ),
  branchNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
    v.description('The bank account branch number, without separators or whitespace.'),
  ),
  ispb: v.optional(
    v.pipe(
      v.pipe(v.string(), v.codePoints(8)),
      v.description('The 8-digit ISPB, with leading zeros.'),
    ),
  ),
  type: v.pipe(v.optional(v.literal('brLocal'), 'brLocal'), v.description('**brLocal**')),
})

export type BRLocalAccountIdentificationSchema = v.InferOutput<
  typeof BRLocalAccountIdentificationSchema
>

export const BalanceSchema = v.strictObject({
  available: v.pipe(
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
    v.description('The balance available for use.'),
  ),
  balance: v.pipe(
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
    v.description('The sum of the transactions that have already been settled.'),
  ),
  currency: v.pipe(
    v.string(),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    ),
  ),
  pending: v.optional(
    v.pipe(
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
      v.description('The sum of the transactions that will be settled in the future.'),
    ),
  ),
  pendingAvailable: v.optional(
    v.pipe(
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
      v.description(
        'The balance that will become the available balance after the pending balance is settled.\n\nThe pending available balance is equal to the lower of the following:\n- The `pending` balance\n- The `pending` balance plus the `available` balance.',
      ),
    ),
  ),
  reserved: v.pipe(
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
    v.description('The balance currently held in reserve.'),
  ),
})

export type BalanceSchema = v.InferOutput<typeof BalanceSchema>

export const PlatformPaymentConfigurationSchema = v.partial(
  v.strictObject({
    salesDayClosingTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
      v.description(
        'Specifies at what time a sales day ends for this account.\n\nPossible values: Time in **"HH:MM"** format. **HH** ranges from **00** to **07**. **MM** must be **00**.\n\nDefault value: **"00:00"**.',
      ),
    ),
    settlementDelayDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Specifies after how many business days the funds in a settlement batch are made available in this balance account. Requires Custom Sales Day Payout to be enabled for your balance account. Contact your account manager or implementation manager to enable this.\n\nPossible values: **1** to **20**, or **null**.\n\nDefault value: **null**.',
      ),
    ),
  }),
)

export type PlatformPaymentConfigurationSchema = v.InferOutput<
  typeof PlatformPaymentConfigurationSchema
>

export const BalanceAccountSchema = v.strictObject({
  accountHolderId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    ),
  ),
  balances: v.optional(
    v.pipe(v.array(BalanceSchema), v.description('List of balances with the amount and currency.')),
  ),
  defaultCurrencyCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description(
        'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
      ),
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the balance account.')),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      ),
    ),
  ),
  migratedAccountCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the account of the migrated account holder in the classic integration.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  platformPaymentConfiguration: v.optional(
    v.pipe(
      PlatformPaymentConfigurationSchema,
      v.description(
        'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the balance account, maximum 150 characters.'),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'closed', 'inactive', 'suspended']),
      v.description('The status of the balance account, set to **active** by default. \n'),
    ),
  ),
  timeZone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      ),
    ),
  ),
})

export type BalanceAccountSchema = v.InferOutput<typeof BalanceAccountSchema>

export const BalanceAccountBaseSchema = v.strictObject({
  accountHolderId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    ),
  ),
  defaultCurrencyCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description(
        'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
      ),
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the balance account.')),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      ),
    ),
  ),
  migratedAccountCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the account of the migrated account holder in the classic integration.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  platformPaymentConfiguration: v.optional(
    v.pipe(
      PlatformPaymentConfigurationSchema,
      v.description(
        'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the balance account, maximum 150 characters.'),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'closed', 'inactive', 'suspended']),
      v.description('The status of the balance account, set to **active** by default. \n'),
    ),
  ),
  timeZone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      ),
    ),
  ),
})

export type BalanceAccountBaseSchema = v.InferOutput<typeof BalanceAccountBaseSchema>

export const BalanceAccountInfoSchema = v.strictObject({
  accountHolderId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    ),
  ),
  defaultCurrencyCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description(
        'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      ),
    ),
  ),
  migratedAccountCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the account of the migrated account holder in the classic integration.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  platformPaymentConfiguration: v.optional(
    v.pipe(
      PlatformPaymentConfigurationSchema,
      v.description(
        'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the balance account, maximum 150 characters.'),
    ),
  ),
  timeZone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      ),
    ),
  ),
})

export type BalanceAccountInfoSchema = v.InferOutput<typeof BalanceAccountInfoSchema>

export const BalanceAccountUpdateRequestSchema = v.partial(
  v.strictObject({
    accountHolderId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
      ),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description(
        'A human-readable description of the balance account. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      ),
    ),
    platformPaymentConfiguration: v.pipe(
      PlatformPaymentConfigurationSchema,
      v.description(
        'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
      ),
    ),
    reference: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference to the balance account.'),
    ),
    status: v.pipe(
      v.picklist(['active', 'closed', 'inactive', 'suspended']),
      v.description(
        'The status of the balance account. Payment instruments linked to the balance account can only be used if the balance account status is **active**.\n\nPossible values: **active**, **closed**, **suspended**.',
      ),
    ),
    timeZone: v.pipe(
      v.string(),
      v.description(
        'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      ),
    ),
  }),
)

export type BalanceAccountUpdateRequestSchema = v.InferOutput<
  typeof BalanceAccountUpdateRequestSchema
>

export const BalancePlatformSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description of the balance platform.'),
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the balance platform.')),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The status of the balance platform.\n\nPossible values: **Active**, **Inactive**, **Closed**, **Suspended**.',
      ),
    ),
  ),
})

export type BalancePlatformSchema = v.InferOutput<typeof BalancePlatformSchema>

export const SweepCounterpartySchema = v.partial(
  v.strictObject({
    balanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the destination or source [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).\n\n > If you are updating the counterparty from a transfer instrument to a balance account, set `transferInstrumentId` to **null**.',
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account that will be the source of funds.\n\nYou can only use this parameter with sweeps of `type` **pull** and if you are processing payments with Adyen.',
      ),
    ),
    transferInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the destination or source [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) depending on the sweep `type`\n\n. To set up automated top-up sweeps to balance accounts in your [marketplace](https://docs.adyen.com/marketplaces/top-up-balance-account/#before-you-begin) or [platform](https://docs.adyen.com/platforms/top-up-balance-account/#before-you-begin), use this parameter in combination with a `merchantAccount` and a sweep `type` of **pull**.\n\nTop-up sweeps start a direct debit request from the source transfer instrument. Contact Adyen Support to enable this feature.> If you are updating the counterparty from a balance account to a transfer instrument, set `balanceAccountId` to **null**.',
      ),
    ),
  }),
)

export type SweepCounterpartySchema = v.InferOutput<typeof SweepCounterpartySchema>

export const SweepScheduleSchema = v.strictObject({
  cronExpression: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A [cron expression](https://en.wikipedia.org/wiki/Cron#CRON_expression) that is used to set the sweep schedule. The schedule uses the time zone of the balance account. \nFor example, **30 17 * * MON** schedules a sweep every Monday at 17:30.\n\nThe expression must have five values separated by a single space in the following order:\n\n* Minute: **0-59**\n\n* Hour: **0-23**\n\n* Day of the month: **1-31**\n\n* Month: **1-12** or **JAN-DEC**\n\n* Day of the week: **0-7** (0 and 7 are Sunday) or **MON-SUN**.\n\nThe following non-standard characters are supported: **&ast;**, **L**, **#**, **W** and **/**. See [crontab guru](https://crontab.guru/) for more examples.\n\nRequired when `type` is **cron**.\n',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['daily', 'weekly', 'monthly', 'balance', 'cron']),
    v.description(
      'The schedule type.\n\nPossible values:\n\n* **cron**: push out funds based on a `cronExpression`.\n\n* **daily**: push out funds daily at 07:00 AM CET.\n\n* **weekly**: push out funds every Monday at 07:00 AM CET.\n\n* **monthly**: push out funds every first of the month at 07:00 AM CET.\n\n* **balance**: execute the sweep instantly if the `triggerAmount` is reached.\n',
    ),
  ),
})

export type SweepScheduleSchema = v.InferOutput<typeof SweepScheduleSchema>

export const SweepConfigurationV2Schema = v.strictObject({
  category: v.optional(
    v.pipe(
      v.picklist(['bank', 'internal', 'platformPayment']),
      v.description(
        'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
      ),
    ),
  ),
  counterparty: v.pipe(
    SweepCounterpartySchema,
    v.description(
      'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
    ),
  ),
  currency: v.pipe(
    v.string(),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
      ),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the sweep.'),
    v.metadata({ readOnly: true }),
  ),
  priorities: v.optional(
    v.pipe(
      v.array(v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])),
      v.description(
        'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
      ),
    ),
  ),
  reason: v.optional(
    v.pipe(
      v.picklist([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approved',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'directDebitNotSupported',
        'error',
        'notEnoughBalance',
        'refusedByCounterpartyBank',
        'routeNotFound',
        'transferInstrumentDoesNotExist',
        'unknown',
      ]),
      v.description('The reason for disabling the sweep.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  reasonDetail: v.optional(
    v.pipe(
      v.string(),
      v.description('The human readable reason for disabling the sweep.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description('Your reference for the sweep configuration.'),
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description(
        'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
      ),
    ),
  ),
  schedule: v.pipe(
    SweepScheduleSchema,
    v.description(
      'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive']),
      v.description(
        'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
      ),
    ),
  ),
  sweepAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
      ),
    ),
  ),
  targetAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
      ),
    ),
  ),
  triggerAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['pull', 'push']), 'push'),
    v.description(
      'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
    ),
  ),
})

export type SweepConfigurationV2Schema = v.InferOutput<typeof SweepConfigurationV2Schema>

export const BalanceSweepConfigurationsResponseSchema = v.strictObject({
  hasNext: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the next page.'),
  ),
  hasPrevious: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the previous page.'),
  ),
  sweeps: v.pipe(
    v.array(SweepConfigurationV2Schema),
    v.description('List of sweeps associated with the balance account.'),
  ),
})

export type BalanceSweepConfigurationsResponseSchema = v.InferOutput<
  typeof BalanceSweepConfigurationsResponseSchema
>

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

export const BankAccountSchema = v.strictObject({
  accountIdentification: v.pipe(
    v.union([
      v.intersect([AULocalAccountIdentificationSchema, v.object({ type: v.literal('auLocal') })]),
      v.intersect([BRLocalAccountIdentificationSchema, v.object({ type: v.literal('brLocal') })]),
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
    v.description(
      'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
    ),
  ),
})

export type BankAccountSchema = v.InferOutput<typeof BankAccountSchema>

export const BankAccountDetailsSchema = v.strictObject({
  accountNumber: v.optional(
    v.pipe(v.string(), v.description('The bank account number, without separators or whitespace.')),
  ),
  accountType: v.pipe(
    v.optional(v.string(), 'checking'),
    v.description(
      'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    ),
  ),
  branchNumber: v.optional(
    v.pipe(
      v.string(),
      v.description('The bank account branch number, without separators or whitespace'),
    ),
  ),
  formFactor: v.pipe(
    v.optional(v.string(), 'physical'),
    v.description(
      'Business accounts with a `formFactor` value of **physical** are business accounts issued under the central bank of that country. The default value is **physical** for NL, US, and UK business accounts. \n\nAdyen creates a local IBAN for business accounts when the `formFactor` value is set to **virtual**. The local IBANs that are supported are for DE and FR, which reference a physical NL account, with funds being routed through the central bank of NL.',
    ),
  ),
  iban: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
      ),
    ),
  ),
  routingNumber: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
      ),
    ),
  ),
  sortCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.string(), 'iban'),
    v.description('**iban** or **usLocal** or **ukLocal**'),
  ),
})

export type BankAccountDetailsSchema = v.InferOutput<typeof BankAccountDetailsSchema>

export const BankAccountIdentificationTypeRequirementSchema = v.strictObject({
  bankAccountIdentificationTypes: v.optional(
    v.pipe(
      v.array(
        v.picklist([
          'auLocal',
          'brLocal',
          'caLocal',
          'czLocal',
          'dkLocal',
          'hkLocal',
          'huLocal',
          'iban',
          'inLocal',
          'jpLocal',
          'legacy',
          'mxLocal',
          'myLocal',
          'noLocal',
          'numberAndBic',
          'nzLocal',
          'plLocal',
          'seLocal',
          'sgLocal',
          'ukLocal',
          'usLocal',
        ]),
      ),
      v.description('List of bank account identification types: eg.; [iban , numberAndBic]'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies the bank account details for a particular route per required field in this object depending on the country of the bank account and the currency of the transfer.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(
      v.literal('bankAccountIdentificationTypeRequirement'),
      'bankAccountIdentificationTypeRequirement',
    ),
    v.description('**bankAccountIdentificationTypeRequirement**'),
  ),
})

export type BankAccountIdentificationTypeRequirementSchema = v.InferOutput<
  typeof BankAccountIdentificationTypeRequirementSchema
>

export const BankAccountIdentificationValidationRequestSchema = v.strictObject({
  accountIdentification: v.pipe(
    v.union([
      v.intersect([AULocalAccountIdentificationSchema, v.object({ type: v.literal('auLocal') })]),
      v.intersect([BRLocalAccountIdentificationSchema, v.object({ type: v.literal('brLocal') })]),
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
    v.description('Bank account identification.'),
  ),
})

export type BankAccountIdentificationValidationRequestSchema = v.InferOutput<
  typeof BankAccountIdentificationValidationRequestSchema
>

export const BankAccountModelSchema = v.strictObject({
  formFactor: v.pipe(
    v.optional(v.nullable(v.picklist(['physical', 'unknown', 'virtual'])), 'physical'),
    v.description(
      'Business accounts with a `formFactor` value of **physical** are business accounts issued under the central bank of that country. The default value is **physical** for NL, US, and UK business accounts. \n\nAdyen creates a local IBAN for business accounts when the `formFactor` value is set to **virtual**. The local IBANs that are supported are for DE and FR, which reference a physical NL account, with funds being routed through the central bank of NL.',
    ),
  ),
})

export type BankAccountModelSchema = v.InferOutput<typeof BankAccountModelSchema>

export const BankIdentificationSchema = v.partial(
  v.strictObject({
    country: v.pipe(
      v.string(),
      v.description(
        'Two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
      ),
    ),
    identification: v.pipe(v.string(), v.description('The bank identification code.')),
    identificationType: v.pipe(
      v.picklist(['bic', 'iban', 'routingNumber', 'sortCode']),
      v.description(
        'The type of the identification.\n\nPossible values: **iban**, **routingNumber**, **sortCode**, **bic**.',
      ),
    ),
  }),
)

export type BankIdentificationSchema = v.InferOutput<typeof BankIdentificationSchema>

export const BrandVariantsRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'List of card brand variants.\n\nPossible values: \n\n- **mc**, **mccredit**, **mccommercialcredit_b2b**, **mcdebit**, **mcbusinessdebit**, **mcbusinessworlddebit**, **mcprepaid**, **mcmaestro**\n\n - **visa**, **visacredit**, **visadebit**, **visaprepaid**.\n\nYou can specify a rule for a generic variant. For example, to create a rule for all Mastercard payment instruments, use **mc**. The rule is applied to all payment instruments under **mc**, such as **mcbusinessdebit** and **mcdebit**.\n\n',
      ),
    ),
  ),
})

export type BrandVariantsRestrictionSchema = v.InferOutput<typeof BrandVariantsRestrictionSchema>

export const BulkAddressSchema = v.strictObject({
  city: v.optional(v.pipe(v.string(), v.description('The name of the city.'))),
  company: v.optional(v.pipe(v.string(), v.description('The name of the company.'))),
  country: v.pipe(
    v.string(),
    v.description('The two-character ISO-3166-1 alpha-2 country code. For example, **US**.'),
  ),
  email: v.optional(v.pipe(v.string(), v.description('The email address.'))),
  houseNumberOrName: v.optional(v.pipe(v.string(), v.description('The house number or name.'))),
  line1: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the street and the number of the building.\n\nFor example: **Simon Carmiggeltstraat 6-50**.',
      ),
    ),
  ),
  line2: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Additional information about the delivery address. For example, an apartment number.',
      ),
    ),
  ),
  line3: v.optional(
    v.pipe(v.string(), v.description('Additional information about the delivery address.')),
  ),
  mobile: v.optional(v.pipe(v.string(), v.description('The full telephone number.'))),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The recipient’s name (person or contact), for example ‘John Doe’.'),
    ),
  ),
  postalCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The postal code.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
      ),
    ),
  ),
  stateOrProvince: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-letter ISO 3166-2 state or province code.\n\nMaximum length: 2 characters for addresses in the US.',
      ),
    ),
  ),
  street: v.optional(v.pipe(v.string(), v.description('The streetname of the house.'))),
})

export type BulkAddressSchema = v.InferOutput<typeof BulkAddressSchema>

export const CapitalBalanceSchema = v.strictObject({
  currency: v.pipe(
    v.string(),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  ),
  fee: v.pipe(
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
    v.description('Fee amount.'),
  ),
  principal: v.pipe(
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
    v.description('Principal amount.'),
  ),
  total: v.pipe(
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
    v.description('Total amount. A sum of principal amount and fee amount.'),
  ),
})

export type CapitalBalanceSchema = v.InferOutput<typeof CapitalBalanceSchema>

export const GrantLimitSchema = v.partial(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The amount available on the grant account.')),
  }),
)

export type GrantLimitSchema = v.InferOutput<typeof GrantLimitSchema>

export const CapitalGrantAccountSchema = v.partial(
  v.strictObject({
    balances: v.pipe(
      v.array(CapitalBalanceSchema),
      v.description('The balances of the grant account.'),
    ),
    fundingBalanceAccountId: v.pipe(
      v.string(),
      v.description('The unique identifier of the balance account used to fund the grant.'),
    ),
    id: v.pipe(v.string(), v.description('The identifier of the grant account.')),
    limits: v.pipe(v.array(GrantLimitSchema), v.description('The limits of the grant account.')),
  }),
)

export type CapitalGrantAccountSchema = v.InferOutput<typeof CapitalGrantAccountSchema>

export const CardConfigurationSchema = v.strictObject({
  activation: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The activation label attached to the card that contains the activation instructions.\n\nThis field overrides the activation label design ID defined in the card configuration profile.',
      ),
    ),
  ),
  activationUrl: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        "Your app's URL, if you want to activate cards through your app. For example, **my-app://ref1236a7d**. A QR code is created based on this URL, and is included in the carrier. Before you use this field, reach out to your Adyen contact to set up the QR code process. \n\nMaximum length: 255 characters.",
      ),
    ),
  ),
  bulkAddress: v.optional(
    v.pipe(
      BulkAddressSchema,
      v.description(
        'Overrides the shipment bulk address defined in the card configuration profile.',
      ),
    ),
  ),
  cardImageId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the card image. This image is printed on the full front of the card.',
      ),
    ),
  ),
  carrier: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The letter or packaging to which the card is attached.\n\nThis field overrides the carrier design ID defined in the card configuration profile. ',
      ),
    ),
  ),
  carrierImageId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the carrier image. This image is printed on the letter to which the card is attached.',
      ),
    ),
  ),
  configurationProfileId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the card configuration profile that contains the settings that are applied to the card. For example, the envelope and PIN mailer designs or the logistics company handling the shipment.\n\nYou can override some of the existing settings in the configuration profile by providing the corresponding fields in the `configuration` object. For example, send the `shipmentMethod` to override the logistics company defined in the card configuration profile.',
    ),
  ),
  currency: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The three-letter [ISO-4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the card. For example, **EUR**.\n\nThis field overrides the existing currency setting on the card configuration profile.',
      ),
    ),
  ),
  envelope: v.optional(
    v.pipe(
      v.string(),
      v.description('Overrides the envelope design ID defined in the card configuration profile. '),
    ),
  ),
  insert: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Any additional material, such as marketing material, that is shipped together with the card.\n\nThis field overrides the insert design ID defined in the card configuration profile.',
      ),
    ),
  ),
  language: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code of the card. For example, **en**.',
      ),
    ),
  ),
  logoImageId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the logo image. This image is printed on the partial front of the card, for example, a logo on the upper right corner.',
      ),
    ),
  ),
  pinMailer: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The letter on which the PIN of the card is printed.\n\nThis field overrides the PIN mailer design ID defined in the card configuration profile.',
      ),
    ),
  ),
  printLine: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Print Line.\n\nText printed on the physical card below the cardholder name. You provide the value, which can be up to 26 characters.',
      ),
    ),
  ),
  shipmentMethod: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The logistics company that ships the card.\n\nThis field overrides the logistics company defined in the card configuration profile.',
      ),
    ),
  ),
})

export type CardConfigurationSchema = v.InferOutput<typeof CardConfigurationSchema>

export const DeliveryAddressSchema = v.strictObject({
  city: v.optional(v.pipe(v.string(), v.description('The name of the city.'))),
  country: v.pipe(
    v.string(),
    v.description(
      "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n>If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    ),
  ),
  line1: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the street. Do not include the number of the building.\n\nFor example, if the address is Simon Carmiggeltstraat 6-50, provide **Simon Carmiggeltstraat**.',
      ),
    ),
  ),
  line2: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The number of the building.\n\nFor example, if the address is Simon Carmiggeltstraat 6-50, provide **6-50**.',
      ),
    ),
  ),
  line3: v.optional(
    v.pipe(v.string(), v.description('Additional information about the delivery address.')),
  ),
  postalCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.',
      ),
    ),
  ),
  stateOrProvince: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The state or province code, maximum 3 characters. For example, **CA** for California in the US or **ON** for Ontario in Canada.\n> Required for the US and Canada.',
      ),
    ),
  ),
})

export type DeliveryAddressSchema = v.InferOutput<typeof DeliveryAddressSchema>

export const NameSchema = v.strictObject({
  firstName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The first name.')),
  lastName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The last name.')),
})

export type NameSchema = v.InferOutput<typeof NameSchema>

export const PhoneNumberSchema = v.partial(
  v.strictObject({
    phoneCountryCode: v.pipe(
      v.string(),
      v.description(
        'The two-character ISO-3166-1 alpha-2 country code of the phone number.\nFor example, **US** or **NL**.',
      ),
    ),
    phoneNumber: v.pipe(
      v.string(),
      v.description(
        'The phone number.\nThe inclusion of the phone number country code is not necessary.',
      ),
    ),
    phoneType: v.pipe(
      v.picklist(['Fax', 'Landline', 'Mobile', 'SIP']),
      v.description(
        'The type of the phone number.\nPossible values: **Landline**, **Mobile**, **SIP**, **Fax**.',
      ),
    ),
  }),
)

export type PhoneNumberSchema = v.InferOutput<typeof PhoneNumberSchema>

export const DeliveryContactSchema = v.strictObject({
  address: v.pipe(DeliveryAddressSchema, v.description('The address of the contact.')),
  company: v.optional(v.pipe(v.string(), v.description('The company name of the contact.'))),
  email: v.optional(v.pipe(v.string(), v.description('The email address of the contact.'))),
  fullPhoneNumber: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The full phone number of the contact provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      ),
    ),
  ),
  name: v.pipe(NameSchema, v.description('The name of the contact.')),
  phoneNumber: v.optional(
    v.pipe(PhoneNumberSchema, v.description('The phone number of the contact.')),
  ),
  webAddress: v.optional(v.pipe(v.string(), v.description("The URL of the contact's website."))),
})

export type DeliveryContactSchema = v.InferOutput<typeof DeliveryContactSchema>

export const ExpirySchema = v.partial(
  v.strictObject({
    month: v.pipe(v.string(), v.description('The month in which the card will expire.')),
    year: v.pipe(v.string(), v.description('The year in which the card will expire.')),
  }),
)

export type ExpirySchema = v.InferOutput<typeof ExpirySchema>

export const CardSchema = v.strictObject({
  authentication: v.optional(
    v.pipe(
      AuthenticationSchema,
      v.description(
        "Contains the card user's password and mobile phone number. This is required when you issue cards that can be used to make online payments within the EEA and the UK, or can be added to digital wallets. Refer to [3D Secure and digital wallets](https://docs.adyen.com/issuing/3d-secure-and-wallets) for more information.",
      ),
    ),
  ),
  bin: v.optional(
    v.pipe(v.string(), v.description('The bank identification number (BIN) of the card number.')),
  ),
  brand: v.pipe(
    v.string(),
    v.description(
      'The brand of the physical or the virtual card.\nPossible values: **visa**, **mc**.',
    ),
  ),
  brandVariant: v.pipe(
    v.string(),
    v.description(
      'The brand variant of the physical or the virtual card. For example, **visadebit** or **mcprepaid**.\n>Reach out to your Adyen contact to get the values relevant for your integration.',
    ),
  ),
  cardholderName: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(26)),
    v.description('The name of the cardholder.\n Maximum length: 26 characters.'),
  ),
  configuration: v.optional(
    v.pipe(
      CardConfigurationSchema,
      v.description(
        'Contains information about the configuration profile for your cards. The configuration profile consists of settings required when creating a physical or a virtual card. You identify a configuration profile with its `configurationProfileId`.\n\nWhen you provide this field in a request, you can override the settings of an existing configuration profile.\n\nReach out to your Adyen contact to get the values that you can send in this object.',
      ),
    ),
  ),
  cvc: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The CVC2 value of the card.\n> The CVC2 is not sent by default. This is only returned in the `POST` response for single-use virtual cards.',
      ),
    ),
  ),
  deliveryContact: v.optional(
    v.pipe(
      DeliveryContactSchema,
      v.description('The delivery contact (name and address) for physical card delivery.'),
    ),
  ),
  expiration: v.optional(v.pipe(ExpirySchema, v.description('The expiration date of the card.'))),
  formFactor: v.pipe(
    v.picklist(['physical', 'unknown', 'virtual']),
    v.description('The form factor of the card.\nPossible values: **virtual**, **physical**.'),
  ),
  lastFour: v.optional(
    v.pipe(v.string(), v.description('Last last four digits of the card number.')),
  ),
  number: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The primary account number (PAN) of the card.\n> The PAN is masked by default and returned only for single-use virtual cards.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  threeDSecure: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The 3DS configuration of the physical or the virtual card. Possible values: **fullySupported**, **secureCorporate**.\n> Reach out to your Adyen contact to get the values relevant for your integration.',
      ),
    ),
  ),
  usage: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies how many times the card can be used. Possible values: **singleUse**, **multiUse**.\n\n> Reach out to your Adyen contact to determine the value relevant for your integration.',
      ),
    ),
  ),
})

export type CardSchema = v.InferOutput<typeof CardSchema>

export const CardInfoSchema = v.strictObject({
  authentication: v.optional(
    v.pipe(
      AuthenticationSchema,
      v.description(
        "Contains the card user's password and mobile phone number. This is required when you issue cards that can be used to make online payments within the EEA and the UK, or can be added to digital wallets. Refer to [3D Secure and digital wallets](https://docs.adyen.com/issuing/3d-secure-and-wallets) for more information.",
      ),
    ),
  ),
  brand: v.pipe(
    v.string(),
    v.description(
      'The brand of the physical or the virtual card.\nPossible values: **visa**, **mc**.',
    ),
  ),
  brandVariant: v.pipe(
    v.string(),
    v.description(
      'The brand variant of the physical or the virtual card. For example, **visadebit** or **mcprepaid**.\n>Reach out to your Adyen contact to get the values relevant for your integration.',
    ),
  ),
  cardholderName: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(26)),
    v.description('The name of the cardholder.\n Maximum length: 26 characters.'),
  ),
  configuration: v.optional(
    v.pipe(
      CardConfigurationSchema,
      v.description(
        'Contains information about the configuration profile for your cards. The configuration profile consists of settings required when creating a physical or a virtual card. You identify a configuration profile with its `configurationProfileId`.\n\nWhen you provide this field in a request, you can override the settings of an existing configuration profile.\n\nReach out to your Adyen contact to get the values that you can send in this object.',
      ),
    ),
  ),
  deliveryContact: v.optional(
    v.pipe(
      DeliveryContactSchema,
      v.description('The delivery contact (name and address) for physical card delivery.'),
    ),
  ),
  formFactor: v.pipe(
    v.picklist(['physical', 'unknown', 'virtual']),
    v.description('The form factor of the card.\nPossible values: **virtual**, **physical**.'),
  ),
  threeDSecure: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The 3DS configuration of the physical or the virtual card. Possible values: **fullySupported**, **secureCorporate**.\n> Reach out to your Adyen contact to get the values relevant for your integration.',
      ),
    ),
  ),
  usage: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies how many times the card can be used. Possible values: **singleUse**, **multiUse**.\n\n> Reach out to your Adyen contact to determine the value relevant for your integration.',
      ),
    ),
  ),
})

export type CardInfoSchema = v.InferOutput<typeof CardInfoSchema>

export const CardOrderSchema = v.partial(
  v.strictObject({
    beginDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the card order is created.'),
    ),
    cardManufacturingProfileId: v.pipe(
      v.string(),
      v.description('The unique identifier of the card manufacturer profile.'),
    ),
    closedDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the card order processing ends.'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date when you manually closed the card order.\n\nCard orders are automatically closed by the end of the day it was created. If you manually closed it beforehand, the closing date is shown as the `endDate`.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the card order.')),
    lockDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the card order processing begins.'),
    ),
    serviceCenter: v.pipe(v.string(), v.description('The service center.')),
    status: v.pipe(
      v.picklist(['closed', 'open']),
      v.description('The status of the card order.\n\nPossible values: **Open**, **Closed**.'),
    ),
  }),
)

export type CardOrderSchema = v.InferOutput<typeof CardOrderSchema>

export const CardOrderItemDeliveryStatusSchema = v.partial(
  v.strictObject({
    errorMessage: v.pipe(v.string(), v.description('An error message.')),
    status: v.pipe(
      v.picklist([
        'created',
        'delivered',
        'notApplicable',
        'processing',
        'produced',
        'rejected',
        'shipped',
        'unknown',
      ]),
      v.description('The status of the PIN delivery.'),
    ),
    trackingNumber: v.pipe(v.string(), v.description('The tracking number of the PIN delivery.')),
  }),
)

export type CardOrderItemDeliveryStatusSchema = v.InferOutput<
  typeof CardOrderItemDeliveryStatusSchema
>

export const CardOrderItemSchema = v.partial(
  v.strictObject({
    balancePlatform: v.pipe(
      v.string(),
      v.description('The unique identifier of the balance platform.'),
    ),
    card: v.pipe(
      CardOrderItemDeliveryStatusSchema,
      v.description(
        'The status of the card delivery.\n\nPossible values: **created**, **rejected**, **processing**, **produced**, **shipped**, **delivered**, **notApplicable**, **unknown**. ',
      ),
    ),
    cardOrderItemId: v.pipe(
      v.string(),
      v.description('The unique identifier of the card order item.'),
    ),
    creationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The ID of the resource.'),
      v.metadata({ readOnly: true }),
    ),
    paymentInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the payment instrument related to the card order item.',
      ),
    ),
    pin: v.pipe(
      CardOrderItemDeliveryStatusSchema,
      v.description('Contains information about the status of the PIN delivery.'),
    ),
    shippingMethod: v.pipe(
      v.string(),
      v.description('The shipping method used to deliver the card or the PIN.'),
    ),
  }),
)

export type CardOrderItemSchema = v.InferOutput<typeof CardOrderItemSchema>

export const CounterpartySchema = v.partial(
  v.strictObject({
    bankAccount: v.pipe(
      BankAccountSchema,
      v.description('Contains information about the bank account.'),
    ),
    transferInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
      ),
    ),
  }),
)

export type CounterpartySchema = v.InferOutput<typeof CounterpartySchema>

export const CounterpartyBankRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.array(BankIdentificationSchema),
      v.description('The list of counterparty bank institutions to be evaluated.'),
    ),
  ),
})

export type CounterpartyBankRestrictionSchema = v.InferOutput<
  typeof CounterpartyBankRestrictionSchema
>

export const CounterpartyTypesRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.array(v.picklist(['balanceAccount', 'bankAccount', 'card', 'transferInstrument'])),
      v.description('The list of counterparty types to be evaluated.'),
    ),
  ),
})

export type CounterpartyTypesRestrictionSchema = v.InferOutput<
  typeof CounterpartyTypesRestrictionSchema
>

export const CountriesRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'List of two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes.',
      ),
    ),
  ),
})

export type CountriesRestrictionSchema = v.InferOutput<typeof CountriesRestrictionSchema>

export const CreateSweepConfigurationV2Schema = v.strictObject({
  category: v.optional(
    v.pipe(
      v.picklist(['bank', 'internal', 'platformPayment']),
      v.description(
        'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
      ),
    ),
  ),
  counterparty: v.pipe(
    SweepCounterpartySchema,
    v.description(
      'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
    ),
  ),
  currency: v.pipe(
    v.string(),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
      ),
    ),
  ),
  priorities: v.optional(
    v.pipe(
      v.array(v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])),
      v.description(
        'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
      ),
    ),
  ),
  reason: v.optional(
    v.pipe(
      v.picklist([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approved',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'directDebitNotSupported',
        'error',
        'notEnoughBalance',
        'refusedByCounterpartyBank',
        'routeNotFound',
        'transferInstrumentDoesNotExist',
        'unknown',
      ]),
      v.description('The reason for disabling the sweep.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  reasonDetail: v.optional(
    v.pipe(
      v.string(),
      v.description('The human readable reason for disabling the sweep.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description('Your reference for the sweep configuration.'),
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description(
        'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
      ),
    ),
  ),
  schedule: v.pipe(
    SweepScheduleSchema,
    v.description(
      'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive']),
      v.description(
        'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
      ),
    ),
  ),
  sweepAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
      ),
    ),
  ),
  targetAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
      ),
    ),
  ),
  triggerAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['pull', 'push']), 'push'),
    v.description(
      'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
    ),
  ),
})

export type CreateSweepConfigurationV2Schema = v.InferOutput<
  typeof CreateSweepConfigurationV2Schema
>

export const DayOfWeekRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.array(
        v.picklist(['friday', 'monday', 'saturday', 'sunday', 'thursday', 'tuesday', 'wednesday']),
      ),
      v.description(
        'List of days of the week.\n\nPossible values: **monday**, **tuesday**, **wednesday**, **thursday**, **friday**, **saturday**, **sunday**.\n\n',
      ),
    ),
  ),
})

export type DayOfWeekRestrictionSchema = v.InferOutput<typeof DayOfWeekRestrictionSchema>

export const DelegatedAuthenticationDataSchema = v.strictObject({
  sdkOutput: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(20000)),
    v.description(
      'A base64-encoded block with the data required to register the SCA device. You obtain this information by using our authentication SDK.',
    ),
  ),
})

export type DelegatedAuthenticationDataSchema = v.InferOutput<
  typeof DelegatedAuthenticationDataSchema
>

export const DeviceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The unique identifier of the SCA device.')),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the SCA device. You can show this name to your user to help them identify the device.',
      ),
    ),
    paymentInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the payment instrument that is associated with the SCA device.',
      ),
    ),
    type: v.pipe(
      v.picklist(['ios', 'android', 'browser']),
      v.description('The type of device.\n\nPossible values: **ios**, **android**, **browser**.'),
    ),
  }),
)

export type DeviceSchema = v.InferOutput<typeof DeviceSchema>

export const PhoneInfoSchema = v.partial(
  v.strictObject({
    hashedNumber: v.pipe(
      v.string(),
      v.description('The hashed value of the phone number used to provision the network token.'),
    ),
    lastFourDigits: v.pipe(
      v.string(),
      v.description(
        'The last four digits of the phone number used to provision the network token.',
      ),
    ),
    number: v.pipe(
      v.string(),
      v.description('The full phone number of the device used to provision the network token.'),
    ),
  }),
)

export type PhoneInfoSchema = v.InferOutput<typeof PhoneInfoSchema>

export const DeviceInfoSchema = v.partial(
  v.strictObject({
    formFactor: v.pipe(
      v.string(),
      v.description('The type of device used to provision the network token.'),
    ),
    osName: v.pipe(
      v.string(),
      v.description('The operating system of the device used to provision the network token.'),
    ),
    phone: v.pipe(
      PhoneInfoSchema,
      v.description(
        'The information about the phone number of the device used to provision the the network token. This object is conditionally returned and is available for up to 24 hours after the provisioning request (access to this field requires a specific user role, please contact your Adyen representative to request permission).',
      ),
    ),
  }),
)

export type DeviceInfoSchema = v.InferOutput<typeof DeviceInfoSchema>

export const DifferentCurrenciesRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Checks the currency of the payment against the currency of the payment instrument.\n\nPossible values:\n\n- **true**: The currency of the payment is different from the currency of the payment instrument.\n\n- **false**: The currencies are the same.\n\n',
      ),
    ),
  ),
})

export type DifferentCurrenciesRestrictionSchema = v.InferOutput<
  typeof DifferentCurrenciesRestrictionSchema
>

export const DurationSchema = v.partial(
  v.strictObject({
    unit: v.pipe(
      v.picklist(['days', 'hours', 'minutes', 'months', 'weeks']),
      v.description(
        'The unit of time. You can only use **minutes** and **hours** if the `interval.type` is **sliding**.\n\nPossible values: **minutes**, **hours**, **days**, **weeks**, or **months**',
      ),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The length of time by the unit. For example, 5 days.\n\nThe maximum duration is 90 days or an equivalent in other units. For example, 3 months.',
      ),
    ),
  }),
)

export type DurationSchema = v.InferOutput<typeof DurationSchema>

export const EntryModesRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.array(
        v.picklist([
          'barcode',
          'chip',
          'cof',
          'contactless',
          'magstripe',
          'manual',
          'ocr',
          'server',
          'unknown',
        ]),
      ),
      v.description(
        'List of point-of-sale entry modes.\n\nPossible values: **barcode**, **chip**, **cof**, **contactless**, **magstripe**, **manual**, **ocr**, **server**.\n\n',
      ),
    ),
  ),
})

export type EntryModesRestrictionSchema = v.InferOutput<typeof EntryModesRestrictionSchema>

export const FeeSchema = v.strictObject({
  amount: v.pipe(AmountSchema, v.description('Contains the fee amount.')),
})

export type FeeSchema = v.InferOutput<typeof FeeSchema>

export const NetworkTokenRequestorSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The id of the network token requestor.')),
    name: v.pipe(v.string(), v.description('The name of the network token requestor.')),
  }),
)

export type NetworkTokenRequestorSchema = v.InferOutput<typeof NetworkTokenRequestorSchema>

export const NetworkTokenSchema = v.partial(
  v.strictObject({
    brandVariant: v.pipe(
      v.string(),
      v.description(
        'The card brand variant of the payment instrument associated with the network token. For example, **mc_prepaid_mrw**.',
      ),
    ),
    creationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time when the network token was created, in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) extended format. For example, **2025-03-19T10:15:30+01:00**..',
      ),
    ),
    device: v.pipe(
      DeviceInfoSchema,
      v.description('Contains information about the device used to provision the network token.'),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the network token.')),
    paymentInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the payment instrument to which this network token belongs to.',
      ),
    ),
    status: v.pipe(
      v.picklist(['active', 'inactive', 'suspended', 'closed']),
      v.description(
        'The status of the network token. Possible values: **active**, **inactive**, **suspended**, **closed**.',
      ),
    ),
    tokenLastFour: v.pipe(
      v.string(),
      v.description('The last four digits of the network token `id`.'),
    ),
    tokenRequestor: v.pipe(
      NetworkTokenRequestorSchema,
      v.description(
        'The token requestor is an entity who requested tokenization of the card for secure payments.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of network token. For example, **wallet**, **cof**.'),
    ),
  }),
)

export type NetworkTokenSchema = v.InferOutput<typeof NetworkTokenSchema>

export const GetNetworkTokenResponseSchema = v.strictObject({
  token: v.pipe(NetworkTokenSchema, v.description('The details of the network token.')),
})

export type GetNetworkTokenResponseSchema = v.InferOutput<typeof GetNetworkTokenResponseSchema>

export const GetTaxFormResponseSchema = v.strictObject({
  content: v.pipe(v.string(), v.description('The content of the tax form in Base64 format.')),
  contentType: v.optional(
    v.pipe(
      v.literal('application/pdf'),
      v.description(
        'The content type of the tax form.\n\nPossible values:\n*  **application/pdf**\n\n',
      ),
    ),
  ),
})

export type GetTaxFormResponseSchema = v.InferOutput<typeof GetTaxFormResponseSchema>

export const RepaymentTermSchema = v.strictObject({
  estimatedDays: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The estimated term for repaying the grant, in days.'),
  ),
  maximumDays: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The maximum term for repaying the grant, in days. Only applies when `contractType` is **loan**.',
      ),
    ),
  ),
})

export type RepaymentTermSchema = v.InferOutput<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = v.strictObject({
  amount: v.pipe(AmountSchema, v.description('The amount to be repaid on a 30-day basis.')),
})

export type ThresholdRepaymentSchema = v.InferOutput<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = v.strictObject({
  basisPoints: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The repayment that is deducted daily from incoming net volume, in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
    ),
  ),
  term: v.optional(
    v.pipe(
      RepaymentTermSchema,
      v.description('An object containing the details of the configuration for repayment term.'),
    ),
  ),
  threshold: v.optional(
    v.pipe(
      ThresholdRepaymentSchema,
      v.description('An object containing the details of the 30-day repayment threshold.'),
    ),
  ),
})

export type RepaymentSchema = v.InferOutput<typeof RepaymentSchema>

export const GrantOfferSchema = v.strictObject({
  accountHolderId: v.pipe(
    v.string(),
    v.description('The identifier of the account holder to which the grant is offered.'),
  ),
  amount: v.optional(v.pipe(AmountSchema, v.description('The principal amount of the grant.'))),
  contractType: v.optional(
    v.pipe(
      v.picklist(['cashAdvance', 'loan']),
      v.description(
        'The contract type of the grant offer. Possible value: **cashAdvance**, **loan**.',
      ),
    ),
  ),
  expiresAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end date of the grant offer validity period.'),
    ),
  ),
  fee: v.optional(v.pipe(FeeSchema, v.description('Details of the fee configuration.'))),
  id: v.optional(v.pipe(v.string(), v.description('The unique identifier of the grant offer.'))),
  repayment: v.optional(
    v.pipe(RepaymentSchema, v.description('Details of the repayment configuration.')),
  ),
  startsAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The starting date of the grant offer validity period.'),
    ),
  ),
})

export type GrantOfferSchema = v.InferOutput<typeof GrantOfferSchema>

export const GrantOffersSchema = v.strictObject({
  grantOffers: v.pipe(
    v.array(GrantOfferSchema),
    v.description('A list of available grant offers.'),
  ),
})

export type GrantOffersSchema = v.InferOutput<typeof GrantOffersSchema>

export const HrefSchema = v.partial(v.object({ href: v.string() }))

export type HrefSchema = v.InferOutput<typeof HrefSchema>

export const IbanAccountIdentificationRequirementSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies the allowed prefixes for the international bank account number as defined in the ISO-13616 standard.',
      ),
    ),
  ),
  ibanPrefixes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Contains the list of allowed prefixes for international bank accounts. For example: NL, US, UK.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(
      v.literal('ibanAccountIdentificationRequirement'),
      'ibanAccountIdentificationRequirement',
    ),
    v.description('**ibanAccountIdentificationRequirement**'),
  ),
})

export type IbanAccountIdentificationRequirementSchema = v.InferOutput<
  typeof IbanAccountIdentificationRequirementSchema
>

export const InternationalTransactionRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Boolean indicating whether transaction is an international transaction.\n\nPossible values:\n\n- **true**: The transaction is an international transaction.\n\n- **false**: The transaction is a domestic transaction.\n\n',
      ),
    ),
  ),
})

export type InternationalTransactionRestrictionSchema = v.InferOutput<
  typeof InternationalTransactionRestrictionSchema
>

export const InvalidFieldSchema = v.object({
  message: v.pipe(v.string(), v.description('Description of the validation error.')),
  name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
  value: v.pipe(v.string(), v.description('The invalid value.')),
})

export type InvalidFieldSchema = v.InferOutput<typeof InvalidFieldSchema>

export const JSONObjectSchema = v.object({})

export type JSONObjectSchema = v.InferOutput<typeof JSONObjectSchema>

export const LinkSchema = v.partial(
  v.object({
    first: v.pipe(HrefSchema, v.description('The link to the first page of the list.')),
    last: v.pipe(HrefSchema, v.description('The link to the last page of the list.')),
    next: v.pipe(HrefSchema, v.description('The link to the next page of the list.')),
    previous: v.pipe(HrefSchema, v.description('The link to the previous page of the list.')),
    self: v.pipe(HrefSchema, v.description('The link to the list page you are currently viewing.')),
  }),
)

export type LinkSchema = v.InferOutput<typeof LinkSchema>

export const ListNetworkTokensResponseSchema = v.partial(
  v.strictObject({
    networkTokens: v.pipe(v.array(NetworkTokenSchema), v.description('List of network tokens.')),
  }),
)

export type ListNetworkTokensResponseSchema = v.InferOutput<typeof ListNetworkTokensResponseSchema>

export const MatchingTransactionsRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of transactions.'),
    ),
  ),
})

export type MatchingTransactionsRestrictionSchema = v.InferOutput<
  typeof MatchingTransactionsRestrictionSchema
>

export const MatchingValuesRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.array(v.picklist(['acquirerId', 'amount', 'currency', 'merchantId', 'merchantName'])),
  ),
})

export type MatchingValuesRestrictionSchema = v.InferOutput<typeof MatchingValuesRestrictionSchema>

export const MccsRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(v.array(v.string()), v.description('List of merchant category codes (MCCs).')),
  ),
})

export type MccsRestrictionSchema = v.InferOutput<typeof MccsRestrictionSchema>

export const MerchantAcquirerPairSchema = v.partial(
  v.strictObject({
    acquirerId: v.pipe(v.string(), v.description('The acquirer ID.')),
    merchantId: v.pipe(v.string(), v.description('The merchant identification number (MID).')),
  }),
)

export type MerchantAcquirerPairSchema = v.InferOutput<typeof MerchantAcquirerPairSchema>

export const StringMatchSchema = v.partial(
  v.strictObject({
    operation: v.pipe(
      v.picklist(['contains', 'endsWith', 'isEqualTo', 'startsWith']),
      v.description(
        'The type of string matching operation. Possible values:  **startsWith**, **endsWith**, **isEqualTo**, **contains**,',
      ),
    ),
    value: v.pipe(v.string(), v.description('The string to be matched.')),
  }),
)

export type StringMatchSchema = v.InferOutput<typeof StringMatchSchema>

export const MerchantNamesRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(v.array(StringMatchSchema)),
})

export type MerchantNamesRestrictionSchema = v.InferOutput<typeof MerchantNamesRestrictionSchema>

export const MerchantsRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.array(MerchantAcquirerPairSchema),
      v.description('List of merchant ID and acquirer ID pairs.'),
    ),
  ),
})

export type MerchantsRestrictionSchema = v.InferOutput<typeof MerchantsRestrictionSchema>

export const NetworkTokenActivationDataRequestSchema = v.partial(
  v.strictObject({
    sdkOutput: v.pipe(
      v.string(),
      v.description(
        "A block of data automatically generated by Adyen's SDK for network token provisioning. This `sdkOutput` is required to create provisioning data for the network token.\n\nFor more information, see the repositories for Adyen's SDKs for network token provisioning:\n* [Adyen Apple Pay Provisioning SDK](https://github.com/Adyen/adyen-apple-pay-provisioning-ios).\n* [Adyen Google Wallet Provisioning SDK](https://github.com/Adyen/adyen-issuing-android)",
      ),
    ),
  }),
)

export type NetworkTokenActivationDataRequestSchema = v.InferOutput<
  typeof NetworkTokenActivationDataRequestSchema
>

export const NetworkTokenActivationDataResponseSchema = v.partial(
  v.strictObject({
    sdkInput: v.pipe(
      v.string(),
      v.description(
        "A block of data that contains the activation data for a network token. This `sdkInput` is required to initialize Adyen's SDK for network token provisioning.\n\nFor more information, see the repositories for Adyen's SDKs for network token provisioning:\n* [Adyen Apple Pay Provisioning SDK](https://github.com/Adyen/adyen-apple-pay-provisioning-ios).\n* [Adyen Google Wallet Provisioning SDK](https://github.com/Adyen/adyen-issuing-android)",
      ),
    ),
  }),
)

export type NetworkTokenActivationDataResponseSchema = v.InferOutput<
  typeof NetworkTokenActivationDataResponseSchema
>

export const PaginatedAccountHoldersResponseSchema = v.strictObject({
  accountHolders: v.pipe(v.array(AccountHolderSchema), v.description('List of account holders.')),
  hasNext: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the next page.'),
  ),
  hasPrevious: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the previous page.'),
  ),
})

export type PaginatedAccountHoldersResponseSchema = v.InferOutput<
  typeof PaginatedAccountHoldersResponseSchema
>

export const PaginatedBalanceAccountsResponseSchema = v.strictObject({
  balanceAccounts: v.pipe(
    v.array(BalanceAccountBaseSchema),
    v.description('List of balance accounts.'),
  ),
  hasNext: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the next page.'),
  ),
  hasPrevious: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the previous page.'),
  ),
})

export type PaginatedBalanceAccountsResponseSchema = v.InferOutput<
  typeof PaginatedBalanceAccountsResponseSchema
>

export const PaginatedGetCardOrderItemResponseSchema = v.strictObject({
  data: v.pipe(
    v.array(CardOrderItemSchema),
    v.description('List of card order items in the card order batch.'),
  ),
  hasNext: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the next page.'),
  ),
  hasPrevious: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the previous page.'),
  ),
})

export type PaginatedGetCardOrderItemResponseSchema = v.InferOutput<
  typeof PaginatedGetCardOrderItemResponseSchema
>

export const PaginatedGetCardOrderResponseSchema = v.strictObject({
  cardOrders: v.optional(
    v.pipe(
      v.array(CardOrderSchema),
      v.description('Contains objects with information about card orders.'),
    ),
  ),
  hasNext: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the next page.'),
  ),
  hasPrevious: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the previous page.'),
  ),
})

export type PaginatedGetCardOrderResponseSchema = v.InferOutput<
  typeof PaginatedGetCardOrderResponseSchema
>

export const PaymentInstrumentSchema = v.strictObject({
  additionalBankAccountIdentifications: v.optional(
    v.pipe(
      v.array(
        v.union([
          v.intersect([IbanAccountIdentificationSchema, v.object({ type: v.literal('iban') })]),
        ]),
      ),
      v.description(
        'Contains optional, additional business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  balanceAccountId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    ),
  ),
  bankAccount: v.optional(
    v.pipe(
      BankAccountDetailsSchema,
      v.description(
        'Contains the business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
      ),
    ),
  ),
  card: v.optional(
    v.pipe(
      CardSchema,
      v.description(
        'Contains information about the card payment instrument. Returned when you create a payment instrument with `type` **card**.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description for the payment instrument, maximum 300 characters.'),
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the payment instrument.')),
  issuingCountryCode: v.pipe(
    v.string(),
    v.description(
      'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    ),
  ),
  paymentInstrumentGroupId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the payment instrument, maximum 150 characters.'),
    ),
  ),
  replacedById: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the payment instrument that replaced this payment instrument.',
      ),
    ),
  ),
  replacementOfId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the payment instrument that is replaced by this payment instrument.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'closed', 'inactive', 'suspended']),
      v.description(
        'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
      ),
    ),
  ),
  statusComment: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The status comment provides additional information for the statusReason of the payment instrument.',
      ),
    ),
  ),
  statusReason: v.optional(
    v.pipe(
      v.picklist([
        'accountClosure',
        'damaged',
        'endOfLife',
        'expired',
        'lost',
        'other',
        'stolen',
        'suspectedFraud',
        'transactionRule',
      ]),
      v.description(
        'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['bankAccount', 'card']),
    v.description('The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.'),
  ),
})

export type PaymentInstrumentSchema = v.InferOutput<typeof PaymentInstrumentSchema>

export const PaginatedPaymentInstrumentsResponseSchema = v.strictObject({
  hasNext: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the next page.'),
  ),
  hasPrevious: v.pipe(
    v.boolean(),
    v.description('Indicates whether there are more items on the previous page.'),
  ),
  paymentInstruments: v.pipe(
    v.array(PaymentInstrumentSchema),
    v.description('List of payment instruments associated with the balance account.'),
  ),
})

export type PaginatedPaymentInstrumentsResponseSchema = v.InferOutput<
  typeof PaginatedPaymentInstrumentsResponseSchema
>

export const PaymentInstrumentGroupSchema = v.strictObject({
  balancePlatform: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the payment instrument group belongs.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description for the payment instrument group.'),
    ),
  ),
  id: v.optional(
    v.pipe(v.string(), v.description('The unique identifier of the payment instrument group.')),
  ),
  properties: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('Properties of the payment instrument group.'),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the payment instrument group.'),
    ),
  ),
  txVariant: v.pipe(v.string(), v.description('The tx variant of the payment instrument group.')),
})

export type PaymentInstrumentGroupSchema = v.InferOutput<typeof PaymentInstrumentGroupSchema>

export const PaymentInstrumentGroupInfoSchema = v.strictObject({
  balancePlatform: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the payment instrument group belongs.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description for the payment instrument group.'),
    ),
  ),
  properties: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('Properties of the payment instrument group.'),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the payment instrument group.'),
    ),
  ),
  txVariant: v.pipe(v.string(), v.description('The tx variant of the payment instrument group.')),
})

export type PaymentInstrumentGroupInfoSchema = v.InferOutput<
  typeof PaymentInstrumentGroupInfoSchema
>

export const PaymentInstrumentInfoSchema = v.strictObject({
  balanceAccountId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    ),
  ),
  bankAccount: v.optional(
    v.pipe(BankAccountModelSchema, v.description('Contains the business account details.')),
  ),
  card: v.optional(
    v.pipe(
      CardInfoSchema,
      v.description(
        'Contains information about the card. Required when you create a payment instrument of `type` **card**.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description for the payment instrument, maximum 300 characters.'),
    ),
  ),
  issuingCountryCode: v.pipe(
    v.string(),
    v.description(
      'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    ),
  ),
  paymentInstrumentGroupId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the payment instrument, maximum 150 characters.'),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'closed', 'inactive', 'suspended']),
      v.description(
        'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
      ),
    ),
  ),
  statusComment: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The status comment provides additional information for the statusReason of the payment instrument.',
      ),
    ),
  ),
  statusReason: v.optional(
    v.pipe(
      v.picklist([
        'accountClosure',
        'damaged',
        'endOfLife',
        'expired',
        'lost',
        'other',
        'stolen',
        'suspectedFraud',
        'transactionRule',
      ]),
      v.description(
        'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['bankAccount', 'card']),
    v.description('The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.'),
  ),
})

export type PaymentInstrumentInfoSchema = v.InferOutput<typeof PaymentInstrumentInfoSchema>

export const PaymentInstrumentRequirementSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies the requirements for the payment instrument that need to be included in the request for a particular route.',
      ),
    ),
  ),
  issuingCountryCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
      ),
    ),
  ),
  issuingCountryCodes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The two-character ISO-3166-1 alpha-2 country code list for payment instruments.',
      ),
    ),
  ),
  onlyForCrossBalancePlatform: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Specifies if the requirement only applies to transfers to another balance platform.',
      ),
    ),
  ),
  paymentInstrumentType: v.optional(
    v.pipe(
      v.picklist(['BankAccount', 'Card']),
      v.description('The type of the payment instrument. For example, "BankAccount" or "Card".'),
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('paymentInstrumentRequirement'), 'paymentInstrumentRequirement'),
    v.description('**paymentInstrumentRequirement**'),
  ),
})

export type PaymentInstrumentRequirementSchema = v.InferOutput<
  typeof PaymentInstrumentRequirementSchema
>

export const PaymentInstrumentRevealInfoSchema = v.strictObject({
  cvc: v.pipe(v.string(), v.description('The CVC2 value of the card.')),
  expiration: v.pipe(ExpirySchema, v.description('The expiration date of the card.')),
  pan: v.pipe(v.string(), v.description('The primary account number (PAN) of the card.')),
})

export type PaymentInstrumentRevealInfoSchema = v.InferOutput<
  typeof PaymentInstrumentRevealInfoSchema
>

export const PaymentInstrumentRevealRequestSchema = v.strictObject({
  encryptedKey: v.pipe(
    v.string(),
    v.description(
      'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
    ),
  ),
  paymentInstrumentId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
    ),
  ),
})

export type PaymentInstrumentRevealRequestSchema = v.InferOutput<
  typeof PaymentInstrumentRevealRequestSchema
>

export const PaymentInstrumentRevealResponseSchema = v.strictObject({
  encryptedData: v.pipe(v.string(), v.description('The data encrypted using the `encryptedKey`.')),
})

export type PaymentInstrumentRevealResponseSchema = v.InferOutput<
  typeof PaymentInstrumentRevealResponseSchema
>

export const PaymentInstrumentUpdateRequestSchema = v.partial(
  v.strictObject({
    balanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the balance account associated with this payment instrument.\n>You can only change the balance account ID if the payment instrument has **inactive** status.',
      ),
    ),
    card: v.pipe(
      CardInfoSchema,
      v.description('Object that contains information about the card payment instrument.'),
    ),
    status: v.pipe(
      v.picklist(['active', 'closed', 'inactive', 'suspended']),
      v.description(
        'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
      ),
    ),
    statusComment: v.pipe(
      v.string(),
      v.description(
        'Comment for the status of the payment instrument.\n\nRequired if `statusReason` is **other**.',
      ),
    ),
    statusReason: v.pipe(
      v.picklist([
        'accountClosure',
        'damaged',
        'endOfLife',
        'expired',
        'lost',
        'other',
        'stolen',
        'suspectedFraud',
        'transactionRule',
      ]),
      v.description(
        'The reason for updating the status of the payment instrument.\n\nPossible values: **lost**, **stolen**, **damaged**, **suspectedFraud**, **expired**, **endOfLife**, **accountClosure**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
      ),
    ),
  }),
)

export type PaymentInstrumentUpdateRequestSchema = v.InferOutput<
  typeof PaymentInstrumentUpdateRequestSchema
>

export const PinChangeRequestSchema = v.strictObject({
  encryptedKey: v.pipe(
    v.string(),
    v.description(
      'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
    ),
  ),
  encryptedPinBlock: v.pipe(
    v.string(),
    v.description(
      'The encrypted [PIN block](https://www.pcisecuritystandards.org/glossary/pin-block).',
    ),
  ),
  paymentInstrumentId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
    ),
  ),
  token: v.pipe(
    v.string(),
    v.description('The 16-digit token that you used to generate the `encryptedPinBlock`.'),
  ),
})

export type PinChangeRequestSchema = v.InferOutput<typeof PinChangeRequestSchema>

export const PinChangeResponseSchema = v.strictObject({
  status: v.pipe(
    v.picklist(['completed', 'pending', 'unavailable']),
    v.description(
      'The status of the request for PIN change.\n\nPossible values: **completed**, **pending**, **unavailable**.',
    ),
  ),
})

export type PinChangeResponseSchema = v.InferOutput<typeof PinChangeResponseSchema>

export const ProcessingTypesRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.array(
        v.picklist([
          'atmWithdraw',
          'balanceInquiry',
          'ecommerce',
          'moto',
          'pos',
          'recurring',
          'token',
          'unknown',
        ]),
      ),
      v.description(
        'List of processing types.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **recurring**, **token**.\n\n',
      ),
    ),
  ),
})

export type ProcessingTypesRestrictionSchema = v.InferOutput<
  typeof ProcessingTypesRestrictionSchema
>

export const PublicKeyResponseSchema = v.strictObject({
  publicKey: v.pipe(
    v.string(),
    v.description('The public key you need for encrypting a symmetric session key.'),
  ),
  publicKeyExpiryDate: v.pipe(v.string(), v.description('The expiry date of the public key.')),
})

export type PublicKeyResponseSchema = v.InferOutput<typeof PublicKeyResponseSchema>

export const RegisterSCAFinalResponseSchema = v.partial(
  v.strictObject({
    success: v.pipe(
      v.boolean(),
      v.description('Specifies if the registration was initiated successfully.'),
    ),
  }),
)

export type RegisterSCAFinalResponseSchema = v.InferOutput<typeof RegisterSCAFinalResponseSchema>

export const RegisterSCARequestSchema = v.strictObject({
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the SCA device that you are registering. You can use it to help your users identify the device.\n\nIf you do not specify a `name`, Adyen automatically generates one.',
      ),
    ),
  ),
  paymentInstrumentId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the payment instrument for which you are registering the SCA device.',
    ),
  ),
  strongCustomerAuthentication: v.pipe(
    DelegatedAuthenticationDataSchema,
    v.description('Contains information required to register the SCA device.'),
  ),
})

export type RegisterSCARequestSchema = v.InferOutput<typeof RegisterSCARequestSchema>

export const RegisterSCAResponseSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the SCA device you are registering.'),
    ),
    paymentInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the payment instrument for which you are registering the SCA device.',
      ),
    ),
    sdkInput: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20000)),
      v.description(
        'A string that you must pass to the authentication SDK to continue with the registration process.',
      ),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Specifies if the registration was initiated successfully.'),
    ),
  }),
)

export type RegisterSCAResponseSchema = v.InferOutput<typeof RegisterSCAResponseSchema>

export const RestServiceErrorSchema = v.strictObject({
  detail: v.pipe(
    v.string(),
    v.description('A human-readable explanation specific to this occurrence of the problem.'),
  ),
  errorCode: v.pipe(v.string(), v.description('A code that identifies the problem type.')),
  instance: v.optional(
    v.pipe(
      v.string(),
      v.description('A unique URI that identifies the specific occurrence of the problem.'),
    ),
  ),
  invalidFields: v.optional(
    v.pipe(
      v.array(InvalidFieldSchema),
      v.description('Detailed explanation of each validation error, when applicable.'),
    ),
  ),
  requestId: v.optional(
    v.pipe(
      v.string(),
      v.description('A unique reference for the request, essentially the same as `pspReference`.'),
    ),
  ),
  response: v.optional(v.pipe(JSONObjectSchema, v.description('JSON response payload.'))),
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The HTTP status code.'),
  ),
  title: v.pipe(v.string(), v.description('A short, human-readable summary of the problem type.')),
  type: v.pipe(
    v.string(),
    v.description(
      'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    ),
  ),
})

export type RestServiceErrorSchema = v.InferOutput<typeof RestServiceErrorSchema>

export const RevealPinRequestSchema = v.strictObject({
  encryptedKey: v.pipe(
    v.string(),
    v.description(
      'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
    ),
  ),
  paymentInstrumentId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
    ),
  ),
})

export type RevealPinRequestSchema = v.InferOutput<typeof RevealPinRequestSchema>

export const RevealPinResponseSchema = v.strictObject({
  encryptedPinBlock: v.pipe(
    v.string(),
    v.description(
      'The encrypted [PIN block](https://www.pcisecuritystandards.org/glossary/pin-block).',
    ),
  ),
  token: v.pipe(
    v.string(),
    v.description('The 16-digit token that you need to extract the `encryptedPinBlock`.'),
  ),
})

export type RevealPinResponseSchema = v.InferOutput<typeof RevealPinResponseSchema>

export const RiskScoresSchema = v.partial(
  v.strictObject({
    mastercard: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Transaction risk score provided by Mastercard. Values provided by Mastercard range between 0 (lowest risk) to 998 (highest risk).',
      ),
    ),
    visa: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Transaction risk score provided by Visa. Values provided by Visa range between 01 (lowest risk) to 99 (highest risk).',
      ),
    ),
  }),
)

export type RiskScoresSchema = v.InferOutput<typeof RiskScoresSchema>

export const RiskScoresRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(RiskScoresSchema),
})

export type RiskScoresRestrictionSchema = v.InferOutput<typeof RiskScoresRestrictionSchema>

export const SameAmountRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(v.boolean()),
})

export type SameAmountRestrictionSchema = v.InferOutput<typeof SameAmountRestrictionSchema>

export const SameCounterpartyRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(v.boolean()),
})

export type SameCounterpartyRestrictionSchema = v.InferOutput<
  typeof SameCounterpartyRestrictionSchema
>

export const SearchRegisteredDevicesResponseSchema = v.partial(
  v.strictObject({
    data: v.pipe(
      v.array(DeviceSchema),
      v.description('Contains a list of registered SCA devices and their corresponding details.'),
    ),
    itemsTotal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total amount of registered SCA devices that match the query parameters.'),
    ),
    link: v.pipe(LinkSchema, v.description('Contains links to the list pages.')),
    pagesTotal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total amount of list pages.'),
    ),
  }),
)

export type SearchRegisteredDevicesResponseSchema = v.InferOutput<
  typeof SearchRegisteredDevicesResponseSchema
>

export const SourceAccountTypesRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(
      v.array(v.picklist(['balanceAccount', 'businessAccount'])),
      v.description('The list of source account types to be evaluated.'),
    ),
  ),
})

export type SourceAccountTypesRestrictionSchema = v.InferOutput<
  typeof SourceAccountTypesRestrictionSchema
>

export const TimeOfDaySchema = v.partial(
  v.strictObject({
    endTime: v.pipe(
      v.string(),
      v.description(
        'The end time in a time-only ISO-8601 extended offset format. For example: **08:00:00+02:00**, **22:30:00-03:00**.\n\n',
      ),
    ),
    startTime: v.pipe(
      v.string(),
      v.description(
        'The start time in a time-only ISO-8601 extended offset format. For example: **08:00:00+02:00**, **22:30:00-03:00**.\n\n',
      ),
    ),
  }),
)

export type TimeOfDaySchema = v.InferOutput<typeof TimeOfDaySchema>

export const TimeOfDayRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(TimeOfDaySchema),
})

export type TimeOfDayRestrictionSchema = v.InferOutput<typeof TimeOfDayRestrictionSchema>

export const TokenRequestorsRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(v.array(v.string())),
})

export type TokenRequestorsRestrictionSchema = v.InferOutput<
  typeof TokenRequestorsRestrictionSchema
>

export const TotalAmountRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(v.pipe(AmountSchema, v.description('The amount value and currency.'))),
})

export type TotalAmountRestrictionSchema = v.InferOutput<typeof TotalAmountRestrictionSchema>

export const TransactionRuleEntityKeySchema = v.partial(
  v.strictObject({
    entityReference: v.pipe(v.string(), v.description('The unique identifier of the resource.')),
    entityType: v.pipe(
      v.string(),
      v.description(
        'The type of resource.\n\nPossible values: **balancePlatform**, **paymentInstrumentGroup**, **accountHolder**, **balanceAccount**, or **paymentInstrument**.',
      ),
    ),
  }),
)

export type TransactionRuleEntityKeySchema = v.InferOutput<typeof TransactionRuleEntityKeySchema>

export const TransactionRuleIntervalSchema = v.strictObject({
  dayOfMonth: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The day of month, used when the `duration.unit` is **months**. If not provided, by default, this is set to **1**, the first day of the month.',
      ),
    ),
  ),
  dayOfWeek: v.optional(
    v.pipe(
      v.picklist(['friday', 'monday', 'saturday', 'sunday', 'thursday', 'tuesday', 'wednesday']),
      v.description(
        'The day of week, used when the `duration.unit` is **weeks**. If not provided, by default, this is set to **monday**.\n\nPossible values: **sunday**, **monday**, **tuesday**, **wednesday**, **thursday**, **friday**.',
      ),
    ),
  ),
  duration: v.optional(
    v.pipe(
      DurationSchema,
      v.description(
        'The duration, which you can specify in hours, days, weeks, or months. The maximum duration is 90 days or an equivalent in other units. Required when the `type` is **rolling** or **sliding**.',
      ),
    ),
  ),
  timeOfDay: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time of day, in **hh:mm:ss** format, used when the `duration.unit` is **hours**. If not provided, by default, this is set to **00:00:00**.',
      ),
    ),
  ),
  timeZone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The [time zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For example, **Europe/Amsterdam**. By default, this is set to **UTC**.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['daily', 'lifetime', 'monthly', 'perTransaction', 'rolling', 'sliding', 'weekly']),
    v.description(
      'The [type of interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) during which the rule conditions and limits apply, and how often counters are reset.\n\nPossible values:\n  * **perTransaction**: conditions are evaluated and the counters are reset for every transaction.\n * **daily**: the counters are reset daily at 00:00:00 CET.\n * **weekly**: the counters are reset every Monday at 00:00:00 CET. \n * **monthly**: the counters reset every first day of the month at 00:00:00 CET. \n * **lifetime**: conditions are applied to the lifetime of the payment instrument.\n * **rolling**: conditions are applied and the counters are reset based on a `duration`. If the reset date and time are not provided, Adyen applies the default reset time similar to fixed intervals. For example, if the duration is every two weeks, the counter resets every third Monday at 00:00:00 CET.\n * **sliding**: conditions are applied and the counters are reset based on the current time and a `duration` that you specify.',
    ),
  ),
})

export type TransactionRuleIntervalSchema = v.InferOutput<typeof TransactionRuleIntervalSchema>

export const WalletProviderAccountScoreRestrictionSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type WalletProviderAccountScoreRestrictionSchema = v.InferOutput<
  typeof WalletProviderAccountScoreRestrictionSchema
>

export const WalletProviderDeviceScoreSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type WalletProviderDeviceScoreSchema = v.InferOutput<typeof WalletProviderDeviceScoreSchema>

export const WalletProviderDeviceTypeSchema = v.strictObject({
  operation: v.pipe(v.string(), v.description('Defines how the condition must be evaluated.')),
  value: v.optional(
    v.array(
      v.picklist([
        'CARD',
        'MOBILE_PHONE',
        'OTHER',
        'PC',
        'TABLET_OR_EREADER',
        'UNKNOWN',
        'WATCH_OR_WRISTBAND',
        'WEARABLE',
      ]),
    ),
  ),
})

export type WalletProviderDeviceTypeSchema = v.InferOutput<typeof WalletProviderDeviceTypeSchema>

export const TransactionRuleRestrictionsSchema = v.partial(
  v.strictObject({
    activeNetworkTokens: v.pipe(
      ActiveNetworkTokensRestrictionSchema,
      v.description(
        "The total number of tokens that a card can have across different kinds of digital wallets on the user's phones, watches, or other wearables.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.",
      ),
    ),
    brandVariants: v.pipe(
      BrandVariantsRestrictionSchema,
      v.description(
        'List of card brand variants and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      ),
    ),
    counterpartyBank: v.pipe(
      CounterpartyBankRestrictionSchema,
      v.description(
        'Contains a list of counterparty financial institutions and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      ),
    ),
    counterpartyTypes: v.pipe(
      CounterpartyTypesRestrictionSchema,
      v.description(
        'Contains a list of counterparty types and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **balanceAccount**\n- **bankAccount**\n- **card**\n- **transferInstrument**',
      ),
    ),
    countries: v.pipe(
      CountriesRestrictionSchema,
      v.description(
        'List of countries and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      ),
    ),
    dayOfWeek: v.pipe(
      DayOfWeekRestrictionSchema,
      v.description(
        'List of week days and the operation. Supported operations: **anyMatch**, **noneMatch**.',
      ),
    ),
    differentCurrencies: v.pipe(
      DifferentCurrenciesRestrictionSchema,
      v.description(
        'Compares the currency of the payment against the currency of the payment instrument, and specifies the operation.\n\nSupported operations: **equals**, **notEquals**.',
      ),
    ),
    entryModes: v.pipe(
      EntryModesRestrictionSchema,
      v.description(
        'List of point-of-sale entry modes and the operation..\n\nSupported operations: **anyMatch**, **noneMatch**.',
      ),
    ),
    internationalTransaction: v.pipe(
      InternationalTransactionRestrictionSchema,
      v.description(
        'Indicates whether transaction is an international transaction and specifies the operation.\n\nSupported operations: **equals**, **notEquals**.',
      ),
    ),
    matchingTransactions: v.pipe(
      MatchingTransactionsRestrictionSchema,
      v.description(
        'The number of transactions and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
      ),
    ),
    matchingValues: v.pipe(
      MatchingValuesRestrictionSchema,
      v.description(
        'Checks if a user has recently made multiple transfers with the specified values.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operation: **allMatch**.\n\nSupported value inputs:\n- **merchantId** and **acquirerId**\n- **amount** and **currency**\n- **merchantName**.',
      ),
    ),
    mccs: v.pipe(
      MccsRestrictionSchema,
      v.description(
        'List of merchant category codes (MCCs) and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      ),
    ),
    merchantNames: v.pipe(
      MerchantNamesRestrictionSchema,
      v.description(
        'List of names that will be compared to the merchant name according to the matching type.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      ),
    ),
    merchants: v.pipe(
      MerchantsRestrictionSchema,
      v.description(
        'List of merchant ID and acquirer ID pairs, and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      ),
    ),
    processingTypes: v.pipe(
      ProcessingTypesRestrictionSchema,
      v.description(
        'List of processing types and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      ),
    ),
    riskScores: v.pipe(
      RiskScoresRestrictionSchema,
      v.description(
        'Risk scores provided by specific sources. The same operation applies to all scores.\n\nCurrent sources available: **visa**, **mastercard**\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
      ),
    ),
    sameAmountRestriction: v.pipe(
      SameAmountRestrictionSchema,
      v.description(
        'Checks if a user has recently sent the same amount of funds in multiple transfers.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operation: **equals**.',
      ),
    ),
    sameCounterpartyRestriction: v.pipe(
      SameCounterpartyRestrictionSchema,
      v.description(
        'Checks if a user has recently made multiple transfers to the same counterparty.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operations: **equals**.',
      ),
    ),
    sourceAccountTypes: v.pipe(
      SourceAccountTypesRestrictionSchema,
      v.description(
        'Contains a list of source account types and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **balanceAccount**\n- **businessAccount**.',
      ),
    ),
    timeOfDay: v.pipe(
      TimeOfDayRestrictionSchema,
      v.description(
        'A start and end time in a time-only ISO-8601 extended offset format. Supported operations: **equals**, **notEquals**.',
      ),
    ),
    tokenRequestors: v.pipe(
      TokenRequestorsRestrictionSchema,
      v.description(
        'List of token requestor IDs and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      ),
    ),
    totalAmount: v.pipe(
      TotalAmountRestrictionSchema,
      v.description(
        'The total amount and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
      ),
    ),
    walletProviderAccountScore: v.pipe(
      WalletProviderAccountScoreRestrictionSchema,
      v.description(
        'Checks the wallet account score.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
      ),
    ),
    walletProviderDeviceScore: v.pipe(
      WalletProviderDeviceScoreSchema,
      v.description(
        'Wallet Provider Device Score and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
      ),
    ),
    walletProviderDeviceType: v.pipe(
      WalletProviderDeviceTypeSchema,
      v.description(
        'Wallet Provider Device Type and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **MOBILE_PHONE**\n- **TABLET_OR_EREADER**\n- **WATCH_OR_WRISTBAND**\n- **WEARABLE**\n\n- **CARD**\n- **PC**\n- **OTHER**\n- **UNKNOWN**\n',
      ),
    ),
  }),
)

export type TransactionRuleRestrictionsSchema = v.InferOutput<
  typeof TransactionRuleRestrictionsSchema
>

export const TransactionRuleSchema = v.strictObject({
  aggregationLevel: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The level at which data must be accumulated, used in rules with `type` **velocity** or **maxUsage**. The level must be the [same or lower in hierarchy](https://docs.adyen.com/issuing/transaction-rules#accumulate-data) than the `entityKey`.\n\nIf not provided, by default, the rule will accumulate data at the **paymentInstrument** level.\n\nPossible values: **paymentInstrument**, **paymentInstrumentGroup**, **balanceAccount**, **accountHolder**, **balancePlatform**.',
      ),
    ),
  ),
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(300)),
    v.description('Your description for the transaction rule.'),
  ),
  endDate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The date when the rule will stop being evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided, the rule will be evaluated until the rule status is set to **inactive**.',
      ),
    ),
  ),
  entityKey: v.pipe(
    TransactionRuleEntityKeySchema,
    v.description('The type and unique identifier of the resource to which the rule applies.'),
  ),
  id: v.optional(
    v.pipe(v.string(), v.description('The unique identifier of the transaction rule.')),
  ),
  interval: v.pipe(
    TransactionRuleIntervalSchema,
    v.description(
      'The [time interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) when the rule conditions apply.',
    ),
  ),
  outcomeType: v.optional(
    v.pipe(
      v.picklist(['enforceSCA', 'hardBlock', 'scoreBased', 'timedBlock']),
      v.description(
        'The [outcome](https://docs.adyen.com/issuing/transaction-rules#outcome) that will be applied when a transaction meets the conditions of the rule.\n\nPossible values:\n* **hardBlock** (default): the transaction is declined.\n* **scoreBased**: the transaction is assigned the `score` you specified. Adyen calculates the total score and if it exceeds 100, the transaction is declined. This value is not allowed when `requestType` is **bankTransfer**.\n\n* **enforceSCA**: your user is prompted to verify their identity using [3D Secure authentication](https://docs.adyen.com/issuing/3d-secure/). If the authentication fails or times out, the transaction is declined. This value is only allowed when `requestType` is **authentication**.',
      ),
    ),
  ),
  overridesRule: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The `id` of the transaction rule you want to override or skip for the specified `entityKey`.',
      ),
    ),
  ),
  purpose: v.optional(
    v.pipe(
      v.picklist(['compliance', 'fraud', 'internalPolicy', 'policy', 'system']),
      v.description(
        "Specifies the reason for creating the rule.\n\nPossible values:\n* **fraud**: the rule is created to regulate fraudulent activity.\n* **policy**: the rule is created to ensure that the transaction adheres to your business' policies. For example, if your business has policies about the Merchant Category Codes (MCCs) allowed on a transaction, you can create a rule to block transactions that have specific MCCs.",
      ),
    ),
  ),
  reference: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(150)),
    v.description('Your reference for the transaction rule.'),
  ),
  requestType: v.optional(
    v.pipe(
      v.picklist(['authentication', 'authorization', 'bankTransfer', 'tokenization']),
      v.description(
        'Indicates the type of request to which the rule applies. If not provided, by default, this is set to **authorization**.\n\nPossible values: **authorization**, **authentication**, **tokenization**, **bankTransfer**.',
      ),
    ),
  ),
  ruleRestrictions: v.pipe(
    TransactionRuleRestrictionsSchema,
    v.description(
      'Contains one or more objects that define the [rule conditions](https://docs.adyen.com/issuing/transaction-rules#conditions). Each object must have a value and an operation which determines how the values must be evaluated.\n\nFor example, a `countries` object can have a list of country codes **["US", "CA"]** in the `value` field and **anyMatch** in the `operation` field.',
    ),
  ),
  score: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'A positive or negative score applied to the transaction if it meets the conditions of the rule. Required when `outcomeType` is **scoreBased**.  The value must be between **-100** and **100**.',
      ),
    ),
  ),
  startDate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The date when the rule will start to be evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided when creating a transaction rule, the `startDate` is set to the date when the rule status is set to **active**. \n\n',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive']),
      v.description(
        'The status of the transaction rule. If you provide a `startDate` in the request, the rule is automatically created \nwith an **active** status. \n\nPossible values: **active**, **inactive**.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['allowList', 'blockList', 'bypass', 'maxUsage', 'velocity']),
    v.description(
      'The [type of rule](https://docs.adyen.com/issuing/transaction-rules#rule-types), which defines if a rule blocks transactions based on individual characteristics or accumulates data.\n\nPossible values:\n * **blockList**: decline a transaction when the conditions are met.\n * **maxUsage**: add the amount or number of transactions for the lifetime of a payment instrument, and then decline a transaction when the specified limits are met.\n * **velocity**: add the amount or number of transactions based on a specified time interval, and then decline a transaction when the specified limits are met.\n * **bypass**: bypass or skip a rule for the specified `entityKey`. Transactions processed to that entity are no longer evaluated by the bypassed rule.  You must provide the `id` of the rule to bypass in `overridesRule` and leave the `ruleRestrictions` object empty.\n',
    ),
  ),
})

export type TransactionRuleSchema = v.InferOutput<typeof TransactionRuleSchema>

export const TransactionRuleInfoSchema = v.strictObject({
  aggregationLevel: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The level at which data must be accumulated, used in rules with `type` **velocity** or **maxUsage**. The level must be the [same or lower in hierarchy](https://docs.adyen.com/issuing/transaction-rules#accumulate-data) than the `entityKey`.\n\nIf not provided, by default, the rule will accumulate data at the **paymentInstrument** level.\n\nPossible values: **paymentInstrument**, **paymentInstrumentGroup**, **balanceAccount**, **accountHolder**, **balancePlatform**.',
      ),
    ),
  ),
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(300)),
    v.description('Your description for the transaction rule.'),
  ),
  endDate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The date when the rule will stop being evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided, the rule will be evaluated until the rule status is set to **inactive**.',
      ),
    ),
  ),
  entityKey: v.pipe(
    TransactionRuleEntityKeySchema,
    v.description('The type and unique identifier of the resource to which the rule applies.'),
  ),
  interval: v.pipe(
    TransactionRuleIntervalSchema,
    v.description(
      'The [time interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) when the rule conditions apply.',
    ),
  ),
  outcomeType: v.optional(
    v.pipe(
      v.picklist(['enforceSCA', 'hardBlock', 'scoreBased', 'timedBlock']),
      v.description(
        'The [outcome](https://docs.adyen.com/issuing/transaction-rules#outcome) that will be applied when a transaction meets the conditions of the rule.\n\nPossible values:\n* **hardBlock** (default): the transaction is declined.\n* **scoreBased**: the transaction is assigned the `score` you specified. Adyen calculates the total score and if it exceeds 100, the transaction is declined. This value is not allowed when `requestType` is **bankTransfer**.\n\n* **enforceSCA**: your user is prompted to verify their identity using [3D Secure authentication](https://docs.adyen.com/issuing/3d-secure/). If the authentication fails or times out, the transaction is declined. This value is only allowed when `requestType` is **authentication**.',
      ),
    ),
  ),
  overridesRule: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The `id` of the transaction rule you want to override or skip for the specified `entityKey`.',
      ),
    ),
  ),
  purpose: v.optional(
    v.pipe(
      v.picklist(['compliance', 'fraud', 'internalPolicy', 'policy', 'system']),
      v.description(
        "Specifies the reason for creating the rule.\n\nPossible values:\n* **fraud**: the rule is created to regulate fraudulent activity.\n* **policy**: the rule is created to ensure that the transaction adheres to your business' policies. For example, if your business has policies about the Merchant Category Codes (MCCs) allowed on a transaction, you can create a rule to block transactions that have specific MCCs.",
      ),
    ),
  ),
  reference: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(150)),
    v.description('Your reference for the transaction rule.'),
  ),
  requestType: v.optional(
    v.pipe(
      v.picklist(['authentication', 'authorization', 'bankTransfer', 'tokenization']),
      v.description(
        'Indicates the type of request to which the rule applies. If not provided, by default, this is set to **authorization**.\n\nPossible values: **authorization**, **authentication**, **tokenization**, **bankTransfer**.',
      ),
    ),
  ),
  ruleRestrictions: v.pipe(
    TransactionRuleRestrictionsSchema,
    v.description(
      'Contains one or more objects that define the [rule conditions](https://docs.adyen.com/issuing/transaction-rules#conditions). Each object must have a value and an operation which determines how the values must be evaluated.\n\nFor example, a `countries` object can have a list of country codes **["US", "CA"]** in the `value` field and **anyMatch** in the `operation` field.',
    ),
  ),
  score: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'A positive or negative score applied to the transaction if it meets the conditions of the rule. Required when `outcomeType` is **scoreBased**.  The value must be between **-100** and **100**.',
      ),
    ),
  ),
  startDate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The date when the rule will start to be evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided when creating a transaction rule, the `startDate` is set to the date when the rule status is set to **active**. \n\n',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive']),
      v.description(
        'The status of the transaction rule. If you provide a `startDate` in the request, the rule is automatically created \nwith an **active** status. \n\nPossible values: **active**, **inactive**.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['allowList', 'blockList', 'bypass', 'maxUsage', 'velocity']),
    v.description(
      'The [type of rule](https://docs.adyen.com/issuing/transaction-rules#rule-types), which defines if a rule blocks transactions based on individual characteristics or accumulates data.\n\nPossible values:\n * **blockList**: decline a transaction when the conditions are met.\n * **maxUsage**: add the amount or number of transactions for the lifetime of a payment instrument, and then decline a transaction when the specified limits are met.\n * **velocity**: add the amount or number of transactions based on a specified time interval, and then decline a transaction when the specified limits are met.\n * **bypass**: bypass or skip a rule for the specified `entityKey`. Transactions processed to that entity are no longer evaluated by the bypassed rule.  You must provide the `id` of the rule to bypass in `overridesRule` and leave the `ruleRestrictions` object empty.\n',
    ),
  ),
})

export type TransactionRuleInfoSchema = v.InferOutput<typeof TransactionRuleInfoSchema>

export const TransactionRuleResponseSchema = v.partial(
  v.strictObject({
    transactionRule: v.pipe(TransactionRuleSchema, v.description('The transaction rule.')),
  }),
)

export type TransactionRuleResponseSchema = v.InferOutput<typeof TransactionRuleResponseSchema>

export const TransactionRulesResponseSchema = v.partial(
  v.strictObject({
    transactionRules: v.pipe(
      v.array(TransactionRuleSchema),
      v.description('List of transaction rules.'),
    ),
  }),
)

export type TransactionRulesResponseSchema = v.InferOutput<typeof TransactionRulesResponseSchema>

export const USInstantPayoutAddressRequirementSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies that you must provide complete street addresses for the party and counterParty for transactions greater than USD 3000.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('usInstantPayoutAddressRequirement'), 'usInstantPayoutAddressRequirement'),
    v.description('**usInstantPayoutAddressRequirement**'),
  ),
})

export type USInstantPayoutAddressRequirementSchema = v.InferOutput<
  typeof USInstantPayoutAddressRequirementSchema
>

export const USInternationalAchAddressRequirementSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies that you must provide a complete street address for International ACH (IAT) transactions.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(
      v.literal('usInternationalAchAddressRequirement'),
      'usInternationalAchAddressRequirement',
    ),
    v.description('**usInternationalAchAddressRequirement**'),
  ),
})

export type USInternationalAchAddressRequirementSchema = v.InferOutput<
  typeof USInternationalAchAddressRequirementSchema
>

export const USInternationalAchPriorityRequirementSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies that transactions deemed to be International ACH (IAT) per OFAC/NACHA rules cannot have fast priority.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(
      v.literal('usInternationalAchPriorityRequirement'),
      'usInternationalAchPriorityRequirement',
    ),
    v.description('**usInternationalAchPriorityRequirement**'),
  ),
})

export type USInternationalAchPriorityRequirementSchema = v.InferOutput<
  typeof USInternationalAchPriorityRequirementSchema
>

export const TransferRouteSchema = v.partial(
  v.strictObject({
    category: v.pipe(
      v.picklist([
        'bank',
        'card',
        'grants',
        'interest',
        'internal',
        'issuedCard',
        'migration',
        'platformPayment',
        'topUp',
        'upgrade',
      ]),
      v.description(
        ' The type of transfer.\n\n Possible values:\n\n  - **bank**: Transfer to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id) or a bank account.\n',
      ),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'The two-character ISO-3166-1 alpha-2 country code of the counterparty. For example, **US** or **NL**.',
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character ISO currency code of transfer. For example, **USD** or **EUR**.',
      ),
    ),
    priority: v.pipe(
      v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
      v.description(
        'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Possible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
      ),
    ),
    requirements: v.pipe(
      v.array(
        v.union([
          v.intersect([
            AdditionalBankIdentificationRequirementSchema,
            v.object({ type: v.literal('additionalBankIdentificationRequirement') }),
          ]),
          v.intersect([
            AddressRequirementSchema,
            v.object({ type: v.literal('addressRequirement') }),
          ]),
          v.intersect([
            AmountMinMaxRequirementSchema,
            v.object({ type: v.literal('amountMinMaxRequirement') }),
          ]),
          v.intersect([
            AmountNonZeroDecimalsRequirementSchema,
            v.object({ type: v.literal('amountNonZeroDecimalsRequirement') }),
          ]),
          v.intersect([
            BankAccountIdentificationTypeRequirementSchema,
            v.object({ type: v.literal('bankAccountIdentificationTypeRequirement') }),
          ]),
          v.intersect([
            IbanAccountIdentificationRequirementSchema,
            v.object({ type: v.literal('ibanAccountIdentificationRequirement') }),
          ]),
          v.intersect([
            PaymentInstrumentRequirementSchema,
            v.object({ type: v.literal('paymentInstrumentRequirement') }),
          ]),
          v.intersect([
            USInstantPayoutAddressRequirementSchema,
            v.object({ type: v.literal('usInstantPayoutAddressRequirement') }),
          ]),
          v.intersect([
            USInternationalAchAddressRequirementSchema,
            v.object({ type: v.literal('usInternationalAchAddressRequirement') }),
          ]),
          v.intersect([
            USInternationalAchPriorityRequirementSchema,
            v.object({ type: v.literal('usInternationalAchPriorityRequirement') }),
          ]),
        ]),
      ),
      v.description(
        'A set of rules defined by clearing houses and banking partners. Your transfer request must adhere to these rules to ensure successful initiation of transfer. Based on the priority, one or more requirements may be returned. Each requirement is defined with a `type` and `description`.',
      ),
    ),
  }),
)

export type TransferRouteSchema = v.InferOutput<typeof TransferRouteSchema>

export const TransferRouteRequestSchema = v.strictObject({
  balanceAccountId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).\nRequired if `counterparty` is **transferInstrumentId**.',
      ),
    ),
  ),
  balancePlatform: v.pipe(
    v.string(),
    v.description(
      'The unique identifier assigned to the balance platform associated with the account holder.',
    ),
  ),
  category: v.pipe(
    v.literal('bank'),
    v.description(
      ' The type of transfer. Possible values:\n\n  - **bank**: Transfer to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id) or a bank account.\n',
    ),
  ),
  counterparty: v.optional(
    v.pipe(
      CounterpartySchema,
      v.description(
        'The recipient of the funds transfer. A bank account or a transfer instrument.',
      ),
    ),
  ),
  country: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-character ISO-3166-1 alpha-2 country code of the counterparty. For example, **US** or **NL**.\n > Either `counterparty` or `country` field must be provided in a transfer route request.',
      ),
    ),
  ),
  currency: v.pipe(
    v.string(),
    v.description(
      'The three-character ISO currency code of transfer. For example, **USD** or **EUR**.',
    ),
  ),
  priorities: v.optional(
    v.pipe(
      v.array(v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])),
      v.description(
        'The list of priorities for the bank transfer. Priorities set the speed at which the transfer is sent and the fees that you have to pay. Multiple values can be provided.\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
      ),
    ),
  ),
})

export type TransferRouteRequestSchema = v.InferOutput<typeof TransferRouteRequestSchema>

export const TransferRouteResponseSchema = v.partial(
  v.strictObject({
    transferRoutes: v.pipe(
      v.array(TransferRouteSchema),
      v.description(
        'List of available priorities for a transfer, along with requirements. Use this information to initiate a transfer.',
      ),
    ),
  }),
)

export type TransferRouteResponseSchema = v.InferOutput<typeof TransferRouteResponseSchema>

export const UpdateNetworkTokenRequestSchema = v.partial(
  v.strictObject({
    status: v.pipe(
      v.picklist(['active', 'suspended', 'closed']),
      v.description(
        'The new status of the network token. Possible values: **active**, **suspended**, **closed**. The **closed** status is final and cannot be changed.',
      ),
    ),
  }),
)

export type UpdateNetworkTokenRequestSchema = v.InferOutput<typeof UpdateNetworkTokenRequestSchema>

export const UpdatePaymentInstrumentSchema = v.strictObject({
  additionalBankAccountIdentifications: v.optional(
    v.pipe(
      v.array(
        v.union([
          v.intersect([IbanAccountIdentificationSchema, v.object({ type: v.literal('iban') })]),
        ]),
      ),
      v.description(
        'Contains optional, additional business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  balanceAccountId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    ),
  ),
  bankAccount: v.optional(
    v.pipe(
      BankAccountDetailsSchema,
      v.description(
        'Contains the business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
      ),
    ),
  ),
  card: v.optional(
    v.pipe(
      CardSchema,
      v.description(
        'Contains information about the card payment instrument. Returned when you create a payment instrument with `type` **card**.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Your description for the payment instrument, maximum 300 characters.'),
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the payment instrument.')),
  issuingCountryCode: v.pipe(
    v.string(),
    v.description(
      'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    ),
  ),
  paymentInstrumentGroupId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description('Your reference for the payment instrument, maximum 150 characters.'),
    ),
  ),
  replacedById: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the payment instrument that replaced this payment instrument.',
      ),
    ),
  ),
  replacementOfId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the payment instrument that is replaced by this payment instrument.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'closed', 'inactive', 'suspended']),
      v.description(
        'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
      ),
    ),
  ),
  statusComment: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Comment for the status of the payment instrument.\n\nRequired if `statusReason` is **other**.',
      ),
    ),
  ),
  statusReason: v.optional(
    v.pipe(
      v.picklist([
        'accountClosure',
        'damaged',
        'endOfLife',
        'expired',
        'lost',
        'other',
        'stolen',
        'suspectedFraud',
        'transactionRule',
      ]),
      v.description(
        'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['bankAccount', 'card']),
    v.description('The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.'),
  ),
})

export type UpdatePaymentInstrumentSchema = v.InferOutput<typeof UpdatePaymentInstrumentSchema>

export const UpdateSweepConfigurationV2Schema = v.strictObject({
  category: v.optional(
    v.pipe(
      v.picklist(['bank', 'internal', 'platformPayment']),
      v.description(
        'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
      ),
    ),
  ),
  counterparty: v.optional(
    v.pipe(
      SweepCounterpartySchema,
      v.description(
        'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
      ),
    ),
  ),
  currency: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
      ),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the sweep.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  priorities: v.optional(
    v.pipe(
      v.array(v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])),
      v.description(
        'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
      ),
    ),
  ),
  reason: v.optional(
    v.pipe(
      v.picklist([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approved',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'directDebitNotSupported',
        'error',
        'notEnoughBalance',
        'refusedByCounterpartyBank',
        'routeNotFound',
        'transferInstrumentDoesNotExist',
        'unknown',
      ]),
      v.description('The reason for disabling the sweep.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  reasonDetail: v.optional(
    v.pipe(
      v.string(),
      v.description('The human readable reason for disabling the sweep.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description('Your reference for the sweep configuration.'),
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description(
        'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
      ),
    ),
  ),
  schedule: v.optional(
    v.pipe(
      SweepScheduleSchema,
      v.description(
        'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive']),
      v.description(
        'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
      ),
    ),
  ),
  sweepAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
      ),
    ),
  ),
  targetAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
      ),
    ),
  ),
  triggerAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['pull', 'push']), 'push'),
    v.description(
      'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
    ),
  ),
})

export type UpdateSweepConfigurationV2Schema = v.InferOutput<
  typeof UpdateSweepConfigurationV2Schema
>

export const AmountDTOSchema = v.object({
  currency: v.pipe(
    v.string(),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    ),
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
    v.description(
      'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  ),
})

export type AmountDTOSchema = v.InferOutput<typeof AmountDTOSchema>

export const AmountUpdateSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      ),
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
      v.description(
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  }),
)

export type AmountUpdateSchema = v.InferOutput<typeof AmountUpdateSchema>

export const ScaEntityTypeSchema = v.picklist(['accountHolder', 'legalEntity', 'paymentInstrument'])

export type ScaEntityTypeSchema = v.InferOutput<typeof ScaEntityTypeSchema>

export const AssociationStatusSchema = v.picklist(['pendingApproval', 'active'])

export type AssociationStatusSchema = v.InferOutput<typeof AssociationStatusSchema>

export const ApproveAssociationRequestSchema = v.object({
  entityId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('The unique identifier of the entity.'),
  ),
  entityType: v.pipe(
    ScaEntityTypeSchema,
    v.description(
      'The type of the entity. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    ),
    v.metadata({ examples: ['accountHolder'] }),
  ),
  scaDeviceIds: v.pipe(
    v.pipe(v.array(v.pipe(v.string(), v.codePoints(30))), v.minLength(0), v.maxLength(5)),
    v.description('List of device ids associated to the entity that will be approved.'),
  ),
  status: v.pipe(
    AssociationStatusSchema,
    v.description(
      'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
    ),
    v.metadata({ examples: ['active'] }),
  ),
})

export type ApproveAssociationRequestSchema = v.InferOutput<typeof ApproveAssociationRequestSchema>

export const AssociationSchema = v.object({
  entityId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('The unique identifier of the entity.'),
  ),
  entityType: v.pipe(
    ScaEntityTypeSchema,
    v.description(
      'The type of entity you are associating the device with. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    ),
    v.metadata({ examples: ['accountHolder'] }),
  ),
  scaDeviceId: v.pipe(
    v.pipe(v.string(), v.codePoints(30)),
    v.description('The unique identifier for the SCA device.'),
    v.metadata({ examples: ['BSDR11111111111A1AAA1AAAAA1AA1'] }),
  ),
  status: v.pipe(
    AssociationStatusSchema,
    v.description(
      'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
    ),
    v.metadata({ examples: ['pendingApproval'] }),
  ),
})

export type AssociationSchema = v.InferOutput<typeof AssociationSchema>

export const ApproveAssociationResponseSchema = v.object({
  scaAssociations: v.pipe(
    v.pipe(v.array(AssociationSchema), v.minLength(1)),
    v.description('The list of associations.'),
  ),
})

export type ApproveAssociationResponseSchema = v.InferOutput<
  typeof ApproveAssociationResponseSchema
>

export const ApproveTransferLimitRequestSchema = v.object({
  transferLimitIds: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(2147483647)),
    v.description(
      'A list that includes the `transferLimitId` of all the pending transfer limits you want to approve.',
    ),
  ),
})

export type ApproveTransferLimitRequestSchema = v.InferOutput<
  typeof ApproveTransferLimitRequestSchema
>

export const ScaDeviceTypeSchema = v.picklist(['browser', 'ios', 'android'])

export type ScaDeviceTypeSchema = v.InferOutput<typeof ScaDeviceTypeSchema>

export const AssociationListingSchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time when the association was created.'),
  ),
  entityId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('The unique identifier of the entity.'),
  ),
  entityType: v.pipe(
    ScaEntityTypeSchema,
    v.description(
      'The type of the entity. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    ),
    v.metadata({ examples: ['accountHolder'] }),
  ),
  scaDeviceId: v.pipe(
    v.pipe(v.string(), v.codePoints(30)),
    v.description('The unique identifier of the SCA device.'),
    v.metadata({ examples: ['BSDR11111111111A1AAA1AAAAA1AA1'] }),
  ),
  scaDeviceName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
      v.description('The human-readable name for the SCA device that was registered.'),
    ),
  ),
  scaDeviceType: v.pipe(
    ScaDeviceTypeSchema,
    v.description('The type of the device.'),
    v.metadata({ examples: ['browser'] }),
  ),
  status: v.pipe(
    AssociationStatusSchema,
    v.description(
      'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
    ),
    v.metadata({ examples: ['pendingApproval'] }),
  ),
})

export type AssociationListingSchema = v.InferOutput<typeof AssociationListingSchema>

export const AuthorisedCardUsersSchema = v.partial(
  v.object({
    legalEntityIds: v.pipe(
      v.array(v.string()),
      v.description(
        'The legal entity IDs of the authorized card users linked to the specified payment instrument.',
      ),
    ),
  }),
)

export type AuthorisedCardUsersSchema = v.InferOutput<typeof AuthorisedCardUsersSchema>

export const ScheduledPayoutFrequencySchema = v.string()

export type ScheduledPayoutFrequencySchema = v.InferOutput<typeof ScheduledPayoutFrequencySchema>

export const BalanceAccountConfigurationSchema = v.object({
  balanceAccountId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the balance account to which you apply the payout schedule.',
    ),
  ),
  balancePlatformPayoutScheduleId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the balance platform payout schedule that is applied to the balance account.',
    ),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time when the payout schedule was created.'),
  ),
  currency: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
      ),
    ),
  ),
  enabled: v.optional(
    v.pipe(v.boolean(), v.description('Specifies whether the payout schedule is active.')),
  ),
  frequency: v.optional(
    v.pipe(
      ScheduledPayoutFrequencySchema,
      v.description(
        'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
      ),
    ),
  ),
  frequencyValue: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated  on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the payout schedule for the balance account.'),
    ),
  ),
  maxPayoutAmount: v.optional(
    v.pipe(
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
      v.description(
        'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
      ),
    ),
  ),
  minPayoutAmount: v.optional(
    v.pipe(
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
      v.description(
        'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Your reference for the payout schedule. This reference does not appear on statements of payouts initiated by the payout schedule.',
      ),
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the payout and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
      ),
    ),
  ),
  retainedAmount: v.optional(
    v.pipe(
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
      v.description(
        'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
      ),
    ),
  ),
  salesDayClosingTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  transferInstrumentId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the transfer instrument to which the funds are paid out.',
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the payout schedule was updated.'),
    ),
  ),
})

export type BalanceAccountConfigurationSchema = v.InferOutput<
  typeof BalanceAccountConfigurationSchema
>

export const BalanceAccountConfigurationRequestSchema = v.object({
  balancePlatformPayoutScheduleId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the payout schedule that is applied to the balance account.',
    ),
  ),
  currency: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
      ),
    ),
  ),
  enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Specifies whether the payout schedule is enabled immediately after it is created.',
      ),
    ),
  ),
  frequency: v.optional(
    v.pipe(
      v.picklist(['daily', 'weekly', 'weekdays', 'monthly']),
      v.description(
        'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
      ),
    ),
  ),
  frequencyValue: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
      ),
    ),
  ),
  maxPayoutAmount: v.optional(
    v.pipe(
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
      v.description(
        'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
      ),
    ),
  ),
  minPayoutAmount: v.optional(
    v.pipe(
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
      v.description(
        'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.string(),
      v.description('The merchant reference that will be shown only in the schedule.'),
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
      ),
    ),
  ),
  retainedAmount: v.optional(
    v.pipe(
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
      v.description(
        'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
      ),
    ),
  ),
  salesDayClosingTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  transferInstrumentId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the transfer instrument to which the funds are paid out.',
    ),
  ),
})

export type BalanceAccountConfigurationRequestSchema = v.InferOutput<
  typeof BalanceAccountConfigurationRequestSchema
>

export const BalanceAccountConfigurationUpdateSchema = v.partial(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
      ),
    ),
    enabled: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Specifies whether the payout schedule is enabled immediately after it is created.',
      ),
    ),
    frequency: v.pipe(
      v.picklist(['daily', 'weekly', 'weekdays', 'monthly']),
      v.description(
        'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
      ),
    ),
    frequencyValue: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
      ),
    ),
    maxPayoutAmount: v.pipe(
      v.nullable(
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
      ),
      v.description(
        'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
      ),
    ),
    minPayoutAmount: v.pipe(
      v.nullable(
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
      ),
      v.description(
        'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
      ),
    ),
    reference: v.pipe(
      v.nullable(v.string()),
      v.description('The merchant reference that will be shown only in the schedule.'),
    ),
    referenceForBeneficiary: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
      ),
    ),
    retainedAmount: v.pipe(
      v.nullable(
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
      ),
      v.description(
        'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
      ),
    ),
    salesDayClosingTime: v.pipe(
      v.string(),
      v.description(
        'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
      ),
      v.metadata({ deprecated: true }),
    ),
    transferInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the transfer instrument to which the funds are paid out.',
      ),
    ),
  }),
)

export type BalanceAccountConfigurationUpdateSchema = v.InferOutput<
  typeof BalanceAccountConfigurationUpdateSchema
>

export const BalanceAccountConfigurationsSchema = v.object({
  balanceAccountPayoutSchedules: v.pipe(
    v.array(BalanceAccountConfigurationSchema),
    v.description('Contains a list of the Balance Account payout schedules.'),
  ),
  link: v.pipe(
    LinkSchema,
    v.description('Contains links to the next and previous page whenever applicable.'),
  ),
})

export type BalanceAccountConfigurationsSchema = v.InferOutput<
  typeof BalanceAccountConfigurationsSchema
>

export const BalancePlatformConfigurationSchema = v.object({
  automaticApplication: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Specifies whether this payout schedule is automatically applied to new balance accounts.',
      ),
    ),
  ),
  balancePlatformId: v.pipe(
    v.string(),
    v.description('The balance platform to which the payout schedule applies.'),
  ),
  countryCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of the country to which the payout schedule applies.',
      ),
    ),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date when the payout schedule was created.'),
  ),
  currency: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for the payout schedule.',
      ),
    ),
  ),
  defaultDescription: v.optional(
    v.pipe(
      v.string(),
      v.description('The default description for payouts initiated by this payout schedule.'),
    ),
  ),
  defaultFrequency: v.optional(
    v.pipe(
      ScheduledPayoutFrequencySchema,
      v.description('The default frequency of payouts initiated by this payout schedule.'),
    ),
  ),
  defaultFrequencyValue: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The default value for date of the month or day of the week when payouts are initiated. Allowed only if `defaultFrequency` is **monthly** or **weekly**.\n\nPossible values if `defaultFrequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated  on the last day of that month.\n\nPossible values if `defaultFrequency` is **weekly**: **[1 - 5]**.',
      ),
    ),
  ),
  defaultReference: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Your internal default reference for the payout schedule.When the payout schedule is applied to a balance account, this reference is also used for that payout schedule.',
      ),
    ),
  ),
  defaultReferenceForBeneficiary: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default reference for beneficiary for payouts initiated by this payout schedule.',
      ),
    ),
  ),
  enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Specifies whether the payout schedule is enabled immediately after it is created.',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the payout schedule for your balance platform.'),
    ),
  ),
  maxPayoutAmount: v.optional(
    v.pipe(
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
      v.description(
        'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**, which means that there is no maximum limit.',
      ),
    ),
  ),
  minPayoutAmount: v.optional(
    v.pipe(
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
      v.description(
        'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**.',
      ),
    ),
  ),
  payoutScheduleDescription: v.pipe(
    v.string(),
    v.description(
      "The type of payout schedule. This type indicates how fast funds are paid out to your user.\n\nPossible values:\n- **Standard**: The funds arrive in your user's transfer instrument two days after the funds are settled.\n- **Accelerated**: The funds arrive to your user's transfer instrument the day after the funds are settled.",
    ),
  ),
  retainedAmount: v.optional(
    v.pipe(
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
      v.description(
        'The amount of funds that must remain available in a balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
      ),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the payout schedule was updated.'),
    ),
  ),
  userSettlementDelay: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The default [settlement delay](https://docs.adyen.com/platforms/settle-funds/#settlement-delay) for this payout schedule.',
    ),
  ),
  userSettlementTime: v.pipe(
    v.string(),
    v.description(
      "The time when the payout funds are settled in your user's transfer instrument. For example, 11:30:00.",
    ),
  ),
  userSettlementTimeZone: v.pipe(
    v.string(),
    v.description('The timezone of the `userSettlementTime`.'),
  ),
})

export type BalancePlatformConfigurationSchema = v.InferOutput<
  typeof BalancePlatformConfigurationSchema
>

export const BalancePlatformConfigurationsSchema = v.object({
  balancePlatformPayoutSchedules: v.pipe(
    v.array(BalancePlatformConfigurationSchema),
    v.description('Contains a list of the payout schedules configured in your balance platform.'),
  ),
})

export type BalancePlatformConfigurationsSchema = v.InferOutput<
  typeof BalancePlatformConfigurationsSchema
>

export const SettingStatusSchema = v.string()

export type SettingStatusSchema = v.InferOutput<typeof SettingStatusSchema>

export const TargetSchema = v.object({
  id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      "The unique identifier of the `target.type`. This can be the ID of your:\n\n* balance platform\n* account holder\n* account holder's balance account",
    ),
  ),
  type: v.pipe(
    v.picklist(['balanceAccount', 'accountHolder', 'balancePlatform']),
    v.description(
      'The resource for which you want to receive notifications. Possible values:\n\n* **balancePlatform**: receive notifications about balance changes in your entire balance platform.\n\n* **accountHolder**: receive notifications about balance changes of a specific user.\n\n* **balanceAccount**: receive notifications about balance changes in a specific balance account.',
    ),
  ),
})

export type TargetSchema = v.InferOutput<typeof TargetSchema>

export const SettingTypeSchema = v.literal('balance')

export type SettingTypeSchema = v.InferOutput<typeof SettingTypeSchema>

export const WebhookSettingSchema = v.object({
  currency: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the webhook setting.')),
  status: v.pipe(
    SettingStatusSchema,
    v.description(
      'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
    ),
  ),
  target: v.pipe(
    TargetSchema,
    v.description('The resource about whose balance change you want to get notified.'),
  ),
  type: v.pipe(SettingTypeSchema, v.description('The type of the webhook setting.')),
})

export type WebhookSettingSchema = v.InferOutput<typeof WebhookSettingSchema>

export const ConditionSchema = v.object({
  balanceType: v.pipe(
    v.picklist(['balance', 'available', 'pending', 'reserved']),
    v.description(
      'Define the type of balance about which you want to get notified. Possible values:\n\n* **available**: the balance available for use.\n\n* **balance**: the sum of transactions that have already been settled.\n\n* **pending**: the sum of transactions that will be settled in the future.\n\n* **reserved**: the balance currently held in reserve.',
    ),
  ),
  conditionType: v.pipe(
    v.picklist(['greaterThan', 'greaterThanOrEqual', 'lessThan', 'lessThanOrEqual']),
    v.description(
      'Define when you want to get notified about a balance change. Possible values:\n\n* **greaterThan**: the balance in the account(s) exceeds the specified `value`.\n\n* **greaterThanOrEqual**: the balance in the account(s) reaches or exceeds the specified `value`.\n\n* **lessThan**: the balance in the account(s) drops below the specified `value`.\n\n* **lessThanOrEqual**: the balance in the account(s) reaches to drops below the specified `value`.',
    ),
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
    v.description('The value limit in the specified balance type and currency, in minor units.'),
  ),
})

export type ConditionSchema = v.InferOutput<typeof ConditionSchema>

export const BalanceWebhookSettingSchema = v.intersect([
  WebhookSettingSchema,
  v.partial(
    v.object({
      conditions: v.pipe(
        v.array(ConditionSchema),
        v.description(
          'The list of settings and criteria for triggering the [balance webhook](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
        ),
      ),
    }),
  ),
])

export type BalanceWebhookSettingSchema = v.InferOutput<typeof BalanceWebhookSettingSchema>

export const BalanceWebhookSettingInfoSchema = v.object({
  conditions: v.optional(
    v.pipe(
      v.pipe(v.array(ConditionSchema), v.minLength(0), v.maxLength(20)),
      v.description(
        'The array of conditions a balance change must meet for Adyen to send the webhook.',
      ),
    ),
  ),
  currency: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    ),
  ),
  status: v.pipe(
    v.picklist(['active', 'inactive']),
    v.description(
      'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
    ),
  ),
  target: v.pipe(
    TargetSchema,
    v.description(
      'The type and ID of the resource about whose balance changes you want to be notified.',
    ),
  ),
  type: v.pipe(
    v.literal('balance'),
    v.description('The type of the webhook you are configuring. Set to **balance**.'),
  ),
})

export type BalanceWebhookSettingInfoSchema = v.InferOutput<typeof BalanceWebhookSettingInfoSchema>

export const TargetUpdateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        "The unique identifier of the `target.type`. This can be the ID of your:\n\n* balance platform\n* account holder\n* account holder's balance account",
      ),
    ),
    type: v.pipe(
      v.picklist(['balanceAccount', 'accountHolder', 'balancePlatform']),
      v.description(
        'The resource for which you want to receive notifications. Possible values:\n\n* **balancePlatform**: receive notifications about balance changes in your entire balance platform.\n\n* **accountHolder**: receive notifications about balance changes of a specific user.\n\n* **balanceAccount**: receive notifications about balance changes in a specific balance account.',
      ),
    ),
  }),
)

export type TargetUpdateSchema = v.InferOutput<typeof TargetUpdateSchema>

export const BalanceWebhookSettingInfoUpdateSchema = v.partial(
  v.object({
    conditions: v.pipe(
      v.nullable(v.pipe(v.array(ConditionSchema), v.minLength(0), v.maxLength(20))),
      v.description(
        'The array of conditions a balance change must meet for Adyen to send the webhook.',
      ),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
      ),
    ),
    status: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description(
        'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
      ),
    ),
    target: v.pipe(
      TargetUpdateSchema,
      v.description(
        'The type and ID of the resource about whose balance changes you want to be notified.',
      ),
    ),
    type: v.pipe(
      v.literal('balance'),
      v.description('The type of the webhook you are configuring. Set to **balance**.'),
    ),
  }),
)

export type BalanceWebhookSettingInfoUpdateSchema = v.InferOutput<
  typeof BalanceWebhookSettingInfoUpdateSchema
>

export const BeginScaDeviceRegistrationRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
    v.description(
      'The name of the SCA device that you are registering. You can use it to help your users identify the device.',
    ),
  ),
  sdkOutput: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20000)),
    v.description(
      "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
    ),
  ),
})

export type BeginScaDeviceRegistrationRequestSchema = v.InferOutput<
  typeof BeginScaDeviceRegistrationRequestSchema
>

export const ScaDeviceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the SCA device you are registering.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
      v.description(
        'The name of the SCA device that you are registering. You can use it to help your users identify the device.',
      ),
    ),
    type: v.pipe(
      ScaDeviceTypeSchema,
      v.description(
        'Type of device registered. \n\nPossible values: **ios**, **android**, **browser**. ',
      ),
    ),
  }),
  v.description(
    'A resource that contains information about a device, including its unique ID, name, and type.',
  ),
)

export type ScaDeviceSchema = v.InferOutput<typeof ScaDeviceSchema>

export const BeginScaDeviceRegistrationResponseSchema = v.partial(
  v.object({
    scaDevice: ScaDeviceSchema,
    sdkInput: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20000)),
      v.description(
        'A string that you must pass to the authentication SDK to continue with the registration process.',
      ),
    ),
  }),
)

export type BeginScaDeviceRegistrationResponseSchema = v.InferOutput<
  typeof BeginScaDeviceRegistrationResponseSchema
>

export const TopUpCounterpartySchema = v.object({
  transferInstrumentId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) that is funding the top-up. ',
    ),
  ),
})

export type TopUpCounterpartySchema = v.InferOutput<typeof TopUpCounterpartySchema>

export const TopUpAmountSchema = v.partial(
  v.object({
    fixed: v.pipe(
      AmountDTOSchema,
      v.description('The fixed amount with which you want to top up the balance account.'),
    ),
    target: v.pipe(
      AmountDTOSchema,
      v.description('The target balance for the balance account that the top-up must achieve.'),
    ),
  }),
)

export type TopUpAmountSchema = v.InferOutput<typeof TopUpAmountSchema>

export const ScheduleTypeSchema = v.picklist(['weekdays', 'weekly', 'monthly'])

export type ScheduleTypeSchema = v.InferOutput<typeof ScheduleTypeSchema>

export const ScheduleSchema = v.object({
  type: v.pipe(
    ScheduleTypeSchema,
    v.description(
      'The type of schedule at which the top up is executed.\n* **weekdays**: pull in funds Monday-Friday at 07:00 AM in the local timezone of the balance account.\n\n* **weekly**: pull in funds every Monday at 07:00 AM in the local timezone of the balance account.\n\n* **monthly**: pull in funds every first of the month at 07:00 AM in the local timezone of the balance account.\n* **null** (default): continuous monitoring.',
    ),
  ),
})

export type ScheduleSchema = v.InferOutput<typeof ScheduleSchema>

export const TriggerSchema = v.object({
  schedule: v.optional(
    v.pipe(
      ScheduleSchema,
      v.description(
        'Contains the details about the schedule that determines when the top up is executed.',
      ),
    ),
  ),
  threshold: v.pipe(
    AmountDTOSchema,
    v.description(
      'The balance threshold that triggers the top-up. If the balance falls below this amount, a top-up is initiated.',
    ),
  ),
})

export type TriggerSchema = v.InferOutput<typeof TriggerSchema>

export const CreateRecurringTopUpSchema = v.object({
  counterparty: v.pipe(
    TopUpCounterpartySchema,
    v.description('The details about the counterparty that is funding the top-up. '),
  ),
  description: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(140)),
    v.description(
      'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80)),
      v.description(
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive']),
      v.description(
        'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
      ),
    ),
  ),
  topUpAmount: v.pipe(
    TopUpAmountSchema,
    v.description(
      'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
    ),
  ),
  trigger: v.pipe(
    TriggerSchema,
    v.description(
      'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
    ),
  ),
})

export type CreateRecurringTopUpSchema = v.InferOutput<typeof CreateRecurringTopUpSchema>

export const ScaExemptionSchema = v.pipe(
  v.picklist(['setByPlatform', 'initialLimit', 'lowerLimit', 'notRegulated', 'alreadyPerformed']),
  v.description(
    "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
  ),
)

export type ScaExemptionSchema = v.InferOutput<typeof ScaExemptionSchema>

export const CreateScaInformationSchema = v.partial(
  v.object({
    exemption: v.pipe(
      ScaExemptionSchema,
      v.description(
        "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
      ),
    ),
    scaOnApproval: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether to initiate Strong Customer Authentication (SCA) later, during approval, or immediately after you submit this request. Possible values:\n* **true**: you can initiate SCA later, during approval, for all pending transfer limits.\n* **false** (default): you initiate SCA immediately after submitting the transfer limit request.',
      ),
    ),
  }),
)

export type CreateScaInformationSchema = v.InferOutput<typeof CreateScaInformationSchema>

export const ScopeSchema = v.pipe(
  v.picklist(['perDay', 'perTransaction']),
  v.description(
    'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
  ),
)

export type ScopeSchema = v.InferOutput<typeof ScopeSchema>

export const TransferTypeSchema = v.pipe(
  v.picklist(['instant', 'all']),
  v.description(
    'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
  ),
)

export type TransferTypeSchema = v.InferOutput<typeof TransferTypeSchema>

export const CreateTransferLimitRequestSchema = v.object({
  amount: v.pipe(
    AmountSchema,
    v.description(
      'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
    ),
  ),
  endsAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(v.string(), v.description('Your reference for the transfer limit.')),
  ),
  scaInformation: v.optional(
    v.pipe(
      CreateScaInformationSchema,
      v.description('Information for the Strong Customer Authentication (SCA)'),
    ),
  ),
  scope: v.pipe(
    ScopeSchema,
    v.description(
      'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
    ),
  ),
  startsAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
      ),
    ),
  ),
  transferType: v.pipe(
    TransferTypeSchema,
    v.description(
      'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
    ),
  ),
})

export type CreateTransferLimitRequestSchema = v.InferOutput<
  typeof CreateTransferLimitRequestSchema
>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('A human-readable explanation specific to this occurrence of the problem.'),
      ),
      errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
      instance: v.pipe(
        v.string(),
        v.description(
          'A URI that identifies the specific occurrence of the problem if applicable.',
        ),
      ),
      invalidFields: v.pipe(
        v.array(InvalidFieldSchema),
        v.description('Array of fields with validation errors when applicable.'),
      ),
      requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP status code.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('A short, human-readable summary of the problem type.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
        ),
      ),
    }),
  ),
  v.description('Standardized error response following RFC-7807 format'),
  v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
)

export type DefaultErrorResponseEntitySchema = v.InferOutput<
  typeof DefaultErrorResponseEntitySchema
>

export const ExecutionResultSchema = v.picklist(['failed', 'succeeded', 'skipped'])

export type ExecutionResultSchema = v.InferOutput<typeof ExecutionResultSchema>

export const FinishScaDeviceRegistrationRequestSchema = v.object({
  sdkOutput: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20000)),
    v.description(
      "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
    ),
  ),
})

export type FinishScaDeviceRegistrationRequestSchema = v.InferOutput<
  typeof FinishScaDeviceRegistrationRequestSchema
>

export const FinishScaDeviceRegistrationResponseSchema = v.partial(
  v.object({ scaDevice: ScaDeviceSchema }),
)

export type FinishScaDeviceRegistrationResponseSchema = v.InferOutput<
  typeof FinishScaDeviceRegistrationResponseSchema
>

export const LimitStatusSchema = v.pipe(
  v.picklist(['active', 'inactive', 'pendingSCA', 'scheduled']),
  v.description(
    'The status of the transfer limit. Possible values:   \n* **active**: the limit is currently active.\n* **inactive**: the limit is currently inactive.\n* **pendingSCA**: the limit is pending until your user performs SCA.\n* **scheduled**: the limit is scheduled to become active at a future date.',
  ),
)

export type LimitStatusSchema = v.InferOutput<typeof LimitStatusSchema>

export const ListAssociationsResponseSchema = v.object({
  _links: v.pipe(
    LinkSchema,
    v.description('A list of hyperlinks to resources related to this response.'),
  ),
  data: v.pipe(
    v.array(AssociationListingSchema),
    v.description('Contains a list of associations and their corresponding details.'),
  ),
  itemsTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The total number of items available.'),
    v.metadata({ examples: [1] }),
  ),
  pagesTotal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The total number of pages available.'),
    v.metadata({ examples: [1] }),
  ),
})

export type ListAssociationsResponseSchema = v.InferOutput<typeof ListAssociationsResponseSchema>

export const MandatePartyIdentificationSchema = v.partial(
  v.object({
    fullName: v.pipe(
      v.string(),
      v.description(
        'The full name of the entity that owns the bank account.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.',
      ),
    ),
  }),
)

export type MandatePartyIdentificationSchema = v.InferOutput<
  typeof MandatePartyIdentificationSchema
>

export const MandateAccountIdentificationSchema = v.object({ type: v.string() })

export type MandateAccountIdentificationSchema = v.InferOutput<
  typeof MandateAccountIdentificationSchema
>

export const MandateBankAccountSchema = v.object({
  accountHolder: v.pipe(
    MandatePartyIdentificationSchema,
    v.description('Contains information about the owner of the counterparty bank account.'),
  ),
  accountIdentification: v.pipe(
    MandateAccountIdentificationSchema,
    v.description(
      'Contains the bank account details of the counterparty. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
    ),
  ),
})

export type MandateBankAccountSchema = v.InferOutput<typeof MandateBankAccountSchema>

export const MandateStatusSchema = v.picklist(['pending', 'approved', 'cancelled'])

export type MandateStatusSchema = v.InferOutput<typeof MandateStatusSchema>

export const MandateTypeSchema = v.literal('bacs')

export type MandateTypeSchema = v.InferOutput<typeof MandateTypeSchema>

export const MandateSchema = v.partial(
  v.object({
    balanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the balance account linked to the payment instrument.',
      ),
    ),
    counterparty: v.pipe(
      MandateBankAccountSchema,
      v.description('Contains information to identify the counterparty.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the mandate was created.'),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the mandate.')),
    paymentInstrumentId: v.pipe(
      v.string(),
      v.description('The unique identifier of the payment instrument linked to the mandate.'),
    ),
    status: v.pipe(
      MandateStatusSchema,
      v.description(
        'The status of the mandate.\n\nPossible values: **pending**, **approved**, **cancelled**.',
      ),
    ),
    type: v.pipe(
      MandateTypeSchema,
      v.description('The type of mandate. Possible value: **bacs**.'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the mandate was updated.'),
    ),
  }),
)

export type MandateSchema = v.InferOutput<typeof MandateSchema>

export const ListMandatesResponseSchema = v.object({
  link: v.pipe(
    LinkSchema,
    v.description('Contains links to the next and previous page whenever applicable.'),
  ),
  mandates: v.pipe(v.array(MandateSchema), v.description('Contains a list of the mandates.')),
})

export type ListMandatesResponseSchema = v.InferOutput<typeof ListMandatesResponseSchema>

export const MandateUpdateSchema = v.partial(
  v.object({
    paymentInstrumentId: v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the payment instrument linked to the mandate.'),
    ),
  }),
)

export type MandateUpdateSchema = v.InferOutput<typeof MandateUpdateSchema>

export const PayoutScheduleExecutionDetailsSchema = v.partial(
  v.object({
    reason: v.pipe(
      v.string(),
      v.description('Human readable reason for why execution was not successful if applicable.'),
    ),
    reasonCode: v.pipe(
      v.string(),
      v.description('Reason Code for why execution was not successful if applicable.'),
    ),
    transferId: v.pipe(
      v.string(),
      v.description('The id of the transfer from executing the payout.'),
    ),
  }),
)

export type PayoutScheduleExecutionDetailsSchema = v.InferOutput<
  typeof PayoutScheduleExecutionDetailsSchema
>

export const PayoutScheduleExecutionSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of the payout execution.')),
    result: v.pipe(
      ExecutionResultSchema,
      v.description(
        'The status of the payout execution.\n\nPossible values:\n- **succeeded**: The payout was sent successfully.\n- **failed**: The payout could not be sent because an error occurred.\n- **skipped**: The payout was not triggered as expected.',
      ),
    ),
    resultDetails: v.pipe(
      PayoutScheduleExecutionDetailsSchema,
      v.description('Contains information about the result of the payout execution.'),
    ),
    triggeredAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the payout execution was initiated.'),
    ),
  }),
)

export type PayoutScheduleExecutionSchema = v.InferOutput<typeof PayoutScheduleExecutionSchema>

export const PayoutScheduleExecutionsSchema = v.object({
  payoutScheduleExecutions: v.pipe(
    v.array(PayoutScheduleExecutionSchema),
    v.description('Contains a list of executions of the payout schedule.'),
  ),
})

export type PayoutScheduleExecutionsSchema = v.InferOutput<typeof PayoutScheduleExecutionsSchema>

export const PayoutSweepExecutionDetailsSchema = v.partial(
  v.object({
    reason: v.pipe(
      v.string(),
      v.description(
        'The human-readable reason for why the sweep execution was not successful, if applicable.',
      ),
    ),
    reasonCode: v.pipe(
      v.string(),
      v.description(
        'The reason code for why the sweep execution was not successful, if applicable.',
      ),
    ),
    sweepConfigurationDisabled: v.pipe(
      v.boolean(),
      v.description('Indicates whether the sweep configuration was disabled.'),
    ),
    transferId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the transfer created by the sweep execution, if applicable.',
      ),
    ),
  }),
)

export type PayoutSweepExecutionDetailsSchema = v.InferOutput<
  typeof PayoutSweepExecutionDetailsSchema
>

export const PayoutSweepExecutionSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of the sweep execution.')),
    result: v.pipe(
      ExecutionResultSchema,
      v.description(
        'The outcome of the sweep execution.\n\nPossible results:\n- **succeeded**: The sweep payout was completed successfully.\n- **failed**: The sweep payout was not completed due to an error.\n- **skipped**: The sweep payout was not triggered as expected.',
      ),
    ),
    resultDetails: v.pipe(
      PayoutSweepExecutionDetailsSchema,
      v.description('Details about the outcome of the sweep execution.'),
    ),
    triggeredAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of when the execution was triggered.'),
    ),
  }),
)

export type PayoutSweepExecutionSchema = v.InferOutput<typeof PayoutSweepExecutionSchema>

export const PayoutSweepExecutionsSchema = v.object({
  link: v.pipe(
    LinkSchema,
    v.description('Contains links to the next and previous page whenever applicable.'),
  ),
  sweepExecutions: v.pipe(
    v.array(PayoutSweepExecutionSchema),
    v.description('Contains a list of executions of the sweep configuration.'),
  ),
})

export type PayoutSweepExecutionsSchema = v.InferOutput<typeof PayoutSweepExecutionsSchema>

export const RecurringTopUpSchema = v.object({
  counterparty: v.pipe(
    TopUpCounterpartySchema,
    v.description('The details about the counterparty that is funding the top-up. '),
  ),
  description: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(140)),
    v.description(
      'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the top up.'),
    v.metadata({ readOnly: true }),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80)),
      v.description(
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive']),
      v.description(
        'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
      ),
    ),
  ),
  topUpAmount: v.pipe(
    TopUpAmountSchema,
    v.description(
      'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
    ),
  ),
  trigger: v.pipe(
    TriggerSchema,
    v.description(
      'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
    ),
  ),
})

export type RecurringTopUpSchema = v.InferOutput<typeof RecurringTopUpSchema>

export const TopUpAmountUpdateSchema = v.partial(
  v.object({
    fixed: v.pipe(
      v.union([AmountUpdateSchema, v.null()]),
      v.description('The fixed amount with which you want to top up the balance account.'),
    ),
    target: v.pipe(
      v.union([AmountUpdateSchema, v.null()]),
      v.description('The target balance for the balance account that the top-up must achieve.'),
    ),
  }),
)

export type TopUpAmountUpdateSchema = v.InferOutput<typeof TopUpAmountUpdateSchema>

export const ScheduleUpdateSchema = v.partial(
  v.object({
    type: v.pipe(
      ScheduleTypeSchema,
      v.description(
        'The type of schedule at which the top up is executed.\n* **weekdays**: pull in funds Monday-Friday at 07:00 AM in the local timezone of the balance account.\n\n* **weekly**: pull in funds every Monday at 07:00 AM in the local timezone of the balance account.\n\n* **monthly**: pull in funds every first of the month at 07:00 AM in the local timezone of the balance account.\n* **null** (default): continuous monitoring.',
      ),
    ),
  }),
)

export type ScheduleUpdateSchema = v.InferOutput<typeof ScheduleUpdateSchema>

export const TriggerUpdateSchema = v.partial(
  v.object({
    schedule: v.pipe(
      v.union([ScheduleUpdateSchema, v.null()]),
      v.description(
        'Contains the details about the schedule that determines when the top up is executed.',
      ),
    ),
    threshold: v.pipe(
      AmountUpdateSchema,
      v.description(
        'The balance threshold that triggers the top-up. If the balance falls below this amount, a top-up is initiated.',
      ),
    ),
  }),
)

export type TriggerUpdateSchema = v.InferOutput<typeof TriggerUpdateSchema>

export const RecurringTopUpUpdateSchema = v.partial(
  v.object({
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(140)),
      v.description(
        'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
      ),
    ),
    referenceForBeneficiary: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80))),
      v.description(
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
      ),
    ),
    status: v.pipe(
      v.nullable(v.picklist(['active', 'inactive'])),
      v.description(
        'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
      ),
    ),
    topUpAmount: v.pipe(
      TopUpAmountUpdateSchema,
      v.description(
        'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
      ),
    ),
    trigger: v.pipe(
      TriggerUpdateSchema,
      v.description(
        'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
      ),
    ),
  }),
)

export type RecurringTopUpUpdateSchema = v.InferOutput<typeof RecurringTopUpUpdateSchema>

export const RecurringTopUpsResultSchema = v.object({
  link: LinkSchema,
  recurringTopUps: v.array(RecurringTopUpSchema),
})

export type RecurringTopUpsResultSchema = v.InferOutput<typeof RecurringTopUpsResultSchema>

export const RemoveAssociationRequestSchema = v.object({
  entityId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('The unique identifier of the entity.'),
  ),
  entityType: v.pipe(
    ScaEntityTypeSchema,
    v.description(
      'The type of the entity.  \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    ),
    v.metadata({ examples: ['accountHolder'] }),
  ),
  scaDeviceIds: v.pipe(
    v.pipe(v.array(v.pipe(v.string(), v.codePoints(30))), v.minLength(0), v.maxLength(5)),
    v.description('A list of device ids associated with the entity that should be removed.'),
  ),
})

export type RemoveAssociationRequestSchema = v.InferOutput<typeof RemoveAssociationRequestSchema>

export const ScaEntitySchema = v.object({
  id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
    v.description('The unique identifier of the entity.'),
    v.metadata({ examples: ['AH9999Z99Z999999ZZZZ9999Z'] }),
  ),
  type: v.pipe(
    ScaEntityTypeSchema,
    v.description(
      'The type of the entity that you are associating with the SCA device. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    ),
    v.metadata({ examples: ['accountHolder'] }),
  ),
})

export type ScaEntitySchema = v.InferOutput<typeof ScaEntitySchema>

export const ScaStatusSchema = v.pipe(
  v.picklist(['notPerformed', 'pending', 'performed']),
  v.description(
    'The status of Strong Customer Authentication (SCA). Possible values:\n* **notPerformed**: the requester was unable to successfully authenticate the request using SCA, or has an SCA exemption.\n* **pending**: the request is pending SCA authentication.\n* **performed**: the request is successfully authenticated using SCA.',
  ),
)

export type ScaStatusSchema = v.InferOutput<typeof ScaStatusSchema>

export const ScaInformationSchema = v.object({
  exemption: v.optional(
    v.pipe(
      ScaExemptionSchema,
      v.description(
        "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
      ),
    ),
  ),
  status: v.pipe(
    ScaStatusSchema,
    v.description(
      'The status of Strong Customer Authentication (SCA). Possible values:\n* **notPerformed**: the requester was unable to successfully authenticate the request using SCA, or has an SCA exemption.\n* **pending**: the request is pending SCA authentication.\n* **performed**: the request is successfully authenticated using SCA.',
    ),
  ),
})

export type ScaInformationSchema = v.InferOutput<typeof ScaInformationSchema>

export const SubmitScaAssociationRequestSchema = v.object({
  entities: v.pipe(
    v.pipe(v.array(ScaEntitySchema), v.minLength(0), v.maxLength(5)),
    v.description('The list of entities to be associated.'),
  ),
})

export type SubmitScaAssociationRequestSchema = v.InferOutput<
  typeof SubmitScaAssociationRequestSchema
>

export const SubmitScaAssociationResponseSchema = v.object({
  scaAssociations: v.pipe(
    v.pipe(v.array(AssociationSchema), v.minLength(1)),
    v.description('List of associations created to the entities and their statuses.'),
  ),
})

export type SubmitScaAssociationResponseSchema = v.InferOutput<
  typeof SubmitScaAssociationResponseSchema
>

export const SummarySchema = v.object({
  legalEntityId: v.pipe(v.string(), v.description('The unique identifier of the legal entity.')),
  taxYears: v.pipe(
    v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description('The tax years for which the legal entity has a tax form.'),
  ),
})

export type SummarySchema = v.InferOutput<typeof SummarySchema>

export const TaxFormSummaryResponseSchema = v.object({
  data: v.pipe(
    v.array(SummarySchema),
    v.description(
      'A list of tax form summaries, where each summary consists of the legal entity and the tax years in which the legal entity has a tax form.',
    ),
  ),
})

export type TaxFormSummaryResponseSchema = v.InferOutput<typeof TaxFormSummaryResponseSchema>

export const TransferLimitSchema = v.pipe(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
      ),
    ),
    endsAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
        ),
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the transfer limit.')),
    limitStatus: v.pipe(
      LimitStatusSchema,
      v.description(
        'The status of the transfer limit. Possible values:   \n* **active**: the limit is currently active.\n* **inactive**: the limit is currently inactive.\n* **pendingSCA**: the limit is pending until your user performs SCA.\n* **scheduled**: the limit is scheduled to become active at a future date.',
      ),
    ),
    reference: v.optional(
      v.pipe(v.string(), v.description('Your reference for the transfer limit.')),
    ),
    scaInformation: v.optional(
      v.pipe(
        ScaInformationSchema,
        v.description('Information for the Strong Customer Authentication (SCA)'),
      ),
    ),
    scope: v.pipe(
      ScopeSchema,
      v.description(
        'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
      ),
    ),
    startsAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
      ),
    ),
    transferType: v.pipe(
      TransferTypeSchema,
      v.description(
        'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
      ),
    ),
  }),
  v.description('The transfer limit configured to regulate outgoing transfers.'),
)

export type TransferLimitSchema = v.InferOutput<typeof TransferLimitSchema>

export const TransferLimitListResponseSchema = v.object({
  transferLimits: v.pipe(
    v.array(TransferLimitSchema),
    v.description('List of available transfer limits.'),
  ),
})

export type TransferLimitListResponseSchema = v.InferOutput<typeof TransferLimitListResponseSchema>

export const UKLocalMandateAccountIdentificationSchema = v.intersect([
  MandateAccountIdentificationSchema,
  v.object({
    accountNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(8)),
        v.description('The 8-digit bank account number, without separators or whitespace.'),
      ),
    ),
    sortCode: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(6)),
        v.description(
          'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.string(), 'ukLocal'), v.description('**ukLocal**')),
  }),
])

export type UKLocalMandateAccountIdentificationSchema = v.InferOutput<
  typeof UKLocalMandateAccountIdentificationSchema
>

export const WebhookSettingsSchema = v.partial(
  v.object({
    webhookSettings: v.pipe(
      v.array(WebhookSettingSchema),
      v.description('The list of webhook settings.'),
    ),
  }),
)

export type WebhookSettingsSchema = v.InferOutput<typeof WebhookSettingsSchema>

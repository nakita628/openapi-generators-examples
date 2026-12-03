import * as z from 'zod'

export const AULocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(5)
    .max(9)
    .meta({ description: 'The bank account number, without separators or whitespace.' }),
  bsbCode: z
    .string()
    .length(6)
    .meta({
      description:
        'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    }),
  type: z.literal('auLocal').default('auLocal').meta({ description: '**auLocal**' }),
})

export type AULocalAccountIdentificationSchema = z.infer<typeof AULocalAccountIdentificationSchema>

export const AmountSchema = z.object({
  currency: z
    .string()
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

export const CapabilitySettingsSchema = z.strictObject({
  amountPerIndustry: z.record(z.string(), AmountSchema).meta({ description: '' }).exactOptional(),
  authorizedCardUsers: z.boolean().meta({ description: '' }).exactOptional(),
  fundingSource: z
    .array(z.enum(['credit', 'debit', 'prepaid']))
    .meta({ description: '' })
    .exactOptional(),
  interval: z.enum(['daily', 'monthly', 'weekly']).meta({ description: '' }).exactOptional(),
  maxAmount: AmountSchema.meta({ description: '' }).exactOptional(),
})

export type CapabilitySettingsSchema = z.infer<typeof CapabilitySettingsSchema>

export const CapabilityProblemEntityRecursiveSchema = z.strictObject({
  documents: z
    .array(z.string())
    .meta({
      description:
        'List of document IDs to which the verification errors related to the capabilities correspond to.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the entity.' }).exactOptional(),
  type: z
    .enum(['BankAccount', 'Document', 'LegalEntity'])
    .meta({
      description:
        'Type of entity. \n\nPossible values: **LegalEntity**, **BankAccount**, **Document**.',
    })
    .exactOptional(),
})

export type CapabilityProblemEntityRecursiveSchema = z.infer<
  typeof CapabilityProblemEntityRecursiveSchema
>

export const CapabilityProblemEntitySchema = z.strictObject({
  documents: z
    .array(z.string())
    .meta({
      description:
        'List of document IDs to which the verification errors related to the capabilities correspond to.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the entity.' }).exactOptional(),
  owner: CapabilityProblemEntityRecursiveSchema.meta({
    description: 'Contains details about the owner of the entity that has an error.',
  }).exactOptional(),
  type: z
    .enum(['BankAccount', 'Document', 'LegalEntity'])
    .meta({
      description:
        'Type of entity. \n\nPossible values: **LegalEntity**, **BankAccount**, **Document**.',
    })
    .exactOptional(),
})

export type CapabilityProblemEntitySchema = z.infer<typeof CapabilityProblemEntitySchema>

export const RemediatingActionSchema = z.strictObject({
  code: z.string().meta({ description: 'The remediating action code.' }).exactOptional(),
  message: z
    .string()
    .meta({ description: 'A description of how you can resolve the verification error.' })
    .exactOptional(),
})

export type RemediatingActionSchema = z.infer<typeof RemediatingActionSchema>

export const VerificationErrorRecursiveSchema = z.strictObject({
  capabilities: z
    .array(
      z.enum([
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
    )
    .meta({ description: 'Contains the capabilities that the verification error applies to.' })
    .exactOptional(),
  code: z.string().meta({ description: 'The verification error code.' }).exactOptional(),
  message: z.string().meta({ description: 'A description of the error.' }).exactOptional(),
  type: z
    .enum(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus'])
    .meta({
      description:
        'The type of error.\n\n\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **dataReview**\n\n',
    })
    .exactOptional(),
  remediatingActions: z
    .array(RemediatingActionSchema)
    .meta({
      description: 'Contains the actions that you can take to resolve the verification error.',
    })
    .exactOptional(),
})

export type VerificationErrorRecursiveSchema = z.infer<typeof VerificationErrorRecursiveSchema>

export const VerificationErrorSchema = z.strictObject({
  capabilities: z
    .array(
      z.enum([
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
    )
    .meta({ description: 'Contains the capabilities that the verification error applies to.' })
    .exactOptional(),
  code: z.string().meta({ description: 'The verification error code.' }).exactOptional(),
  message: z.string().meta({ description: 'A description of the error.' }).exactOptional(),
  remediatingActions: z
    .array(RemediatingActionSchema)
    .meta({
      description: 'Contains the actions that you can take to resolve the verification error.',
    })
    .exactOptional(),
  subErrors: z
    .array(VerificationErrorRecursiveSchema)
    .meta({ description: 'Contains more granular information about the verification error.' })
    .exactOptional(),
  type: z
    .enum(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus'])
    .meta({
      description:
        'The type of error.\n\n\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **dataReview**\n\n',
    })
    .exactOptional(),
})

export type VerificationErrorSchema = z.infer<typeof VerificationErrorSchema>

export const CapabilityProblemSchema = z.strictObject({
  entity: CapabilityProblemEntitySchema.meta({
    description: 'Contains the type of the entity and the corresponding ID.',
  }).exactOptional(),
  verificationErrors: z
    .array(VerificationErrorSchema)
    .meta({ description: 'Contains information about the verification error.' })
    .exactOptional(),
})

export type CapabilityProblemSchema = z.infer<typeof CapabilityProblemSchema>

export const AccountSupportingEntityCapabilitySchema = z.strictObject({
  allowed: z
    .boolean()
    .meta({
      description:
        'Indicates whether the supporting entity capability is allowed. Adyen sets this to **true** if the verification is successful and the account holder is permitted to use the capability.',
      readOnly: true,
    })
    .exactOptional(),
  allowedLevel: z
    .enum(['high', 'low', 'medium', 'notApplicable'])
    .meta({
      description:
        'The capability level that is allowed for the account holder.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
      readOnly: true,
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Indicates whether the capability is enabled. If **false**, the capability is temporarily disabled for the account holder.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The ID of the supporting entity.', readOnly: true })
    .exactOptional(),
  requested: z
    .boolean()
    .meta({
      description:
        'Indicates whether the capability is requested. To check whether the account holder is permitted to use the capability, refer to the `allowed` field.',
    })
    .exactOptional(),
  requestedLevel: z
    .enum(['high', 'low', 'medium', 'notApplicable'])
    .meta({
      description:
        'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
    })
    .exactOptional(),
  verificationStatus: z
    .enum(['invalid', 'pending', 'rejected', 'valid'])
    .meta({
      description:
        'The status of the verification checks for the supporting entity capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
      readOnly: true,
    })
    .exactOptional(),
})

export type AccountSupportingEntityCapabilitySchema = z.infer<
  typeof AccountSupportingEntityCapabilitySchema
>

export const AccountHolderCapabilitySchema = z.strictObject({
  allowed: z
    .boolean()
    .meta({
      description:
        'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful and the account holder is permitted to use the capability.',
      readOnly: true,
    })
    .exactOptional(),
  allowedLevel: z
    .enum(['high', 'low', 'medium', 'notApplicable'])
    .meta({
      description:
        'The capability level that is allowed for the account holder.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
      readOnly: true,
    })
    .exactOptional(),
  allowedSettings: CapabilitySettingsSchema.meta({
    description: 'A JSON object containing the settings that are allowed for the account holder.',
    readOnly: true,
  }).exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Indicates whether the capability is enabled. If **false**, the capability is temporarily disabled for the account holder.',
    })
    .exactOptional(),
  problems: z
    .array(CapabilityProblemSchema)
    .meta({
      description:
        'Contains verification errors and the actions that you can take to resolve them.',
      readOnly: true,
    })
    .exactOptional(),
  requested: z
    .boolean()
    .meta({
      description:
        'Indicates whether the capability is requested. To check whether the account holder is permitted to use the capability, refer to the `allowed` field.',
    })
    .exactOptional(),
  requestedLevel: z
    .enum(['high', 'low', 'medium', 'notApplicable'])
    .meta({
      description:
        'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
    })
    .exactOptional(),
  requestedSettings: CapabilitySettingsSchema.meta({
    description:
      'A JSON object containing the settings that were requested for the account holder.',
    readOnly: true,
  }).exactOptional(),
  transferInstruments: z
    .array(AccountSupportingEntityCapabilitySchema)
    .meta({
      description:
        'Contains the status of the transfer instruments associated with this capability. ',
      readOnly: true,
    })
    .exactOptional(),
  verificationStatus: z
    .enum(['invalid', 'pending', 'rejected', 'valid'])
    .meta({
      description:
        'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
      readOnly: true,
    })
    .exactOptional(),
})

export type AccountHolderCapabilitySchema = z.infer<typeof AccountHolderCapabilitySchema>

export const AddressSchema = z.strictObject({
  city: z
    .string()
    .max(3000)
    .meta({ description: 'The name of the city. Maximum length: 3000 characters.' }),
  country: z
    .string()
    .meta({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
  houseNumberOrName: z
    .string()
    .max(3000)
    .meta({ description: 'The number or name of the house. Maximum length: 3000 characters.' }),
  postalCode: z
    .string()
    .meta({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
  stateOrProvince: z
    .string()
    .meta({
      description:
        'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
    })
    .exactOptional(),
  street: z
    .string()
    .max(3000)
    .meta({
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
})

export type AddressSchema = z.infer<typeof AddressSchema>

export const PhoneSchema = z.strictObject({
  number: z
    .string()
    .meta({
      description:
        'The full phone number provided as a single string. \nFor example, **"0031 6 11 22 33 44"**, **"+316/1122-3344"**, \n\n or **"(0031) 611223344"**.',
    }),
  type: z
    .enum(['landline', 'mobile'])
    .meta({ description: 'Type of phone number.\nPossible values: \n**Landline**, **Mobile**.\n' }),
})

export type PhoneSchema = z.infer<typeof PhoneSchema>

export const ContactDetailsSchema = z
  .strictObject({
    address: AddressSchema.meta({ description: 'The address of the account holder.' }),
    email: z.string().meta({ description: 'The email address of the account holder.' }),
    phone: PhoneSchema.meta({ description: 'The phone number of the account holder.' }),
    webAddress: z
      .string()
      .meta({ description: "The URL of the account holder's website." })
      .exactOptional(),
  })
  .meta({ deprecated: true })

export type ContactDetailsSchema = z.infer<typeof ContactDetailsSchema>

export const VerificationDeadlineSchema = z.strictObject({
  capabilities: z
    .array(
      z.enum([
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
    )
    .meta({ description: 'The names of the capabilities to be disallowed.', readOnly: true }),
  entityIds: z
    .array(z.string())
    .meta({
      description: 'The unique identifiers of the bank account(s) that the deadline applies to',
      readOnly: true,
    })
    .exactOptional(),
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date that verification is due by before capabilities are disallowed.',
      readOnly: true,
    }),
})

export type VerificationDeadlineSchema = z.infer<typeof VerificationDeadlineSchema>

export const AccountHolderSchema = z.strictObject({
  balancePlatform: z
    .string()
    .meta({
      description:
        'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
    })
    .exactOptional(),
  capabilities: z
    .record(z.string(), AccountHolderCapabilitySchema)
    .meta({
      description:
        'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
    })
    .exactOptional(),
  contactDetails: ContactDetailsSchema.meta({
    description: 'Contact details of the account holder.',
    deprecated: true,
  }).exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the account holder.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the account holder.', readOnly: true }),
  legalEntityId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) associated with the account holder. Adyen performs a verification process against the legal entity of the account holder.',
    }),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
    })
    .exactOptional(),
  migratedAccountHolderCode: z
    .string()
    .meta({
      description:
        'The unique identifier of the migrated account holder in the classic integration.',
      readOnly: true,
    })
    .exactOptional(),
  primaryBalanceAccount: z
    .string()
    .meta({
      description:
        "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
    })
    .exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the account holder.' })
    .exactOptional(),
  status: z
    .enum(['active', 'closed', 'suspended'])
    .meta({
      description:
        'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
    })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
    })
    .exactOptional(),
  verificationDeadlines: z
    .array(VerificationDeadlineSchema)
    .meta({
      description:
        'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
      readOnly: true,
    })
    .exactOptional(),
})

export type AccountHolderSchema = z.infer<typeof AccountHolderSchema>

export const AccountHolderInfoSchema = z.strictObject({
  balancePlatform: z
    .string()
    .meta({
      description:
        'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
    })
    .exactOptional(),
  capabilities: z
    .record(z.string(), AccountHolderCapabilitySchema)
    .meta({
      description:
        'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
    })
    .exactOptional(),
  contactDetails: ContactDetailsSchema.meta({
    description: 'Contact details of the account holder.',
    deprecated: true,
  }).exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the account holder.' })
    .exactOptional(),
  legalEntityId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) associated with the account holder. Adyen performs a verification process against the legal entity of the account holder.',
    }),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
    })
    .exactOptional(),
  migratedAccountHolderCode: z
    .string()
    .meta({
      description:
        'The unique identifier of the migrated account holder in the classic integration.',
      readOnly: true,
    })
    .exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the account holder.' })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
    })
    .exactOptional(),
})

export type AccountHolderInfoSchema = z.infer<typeof AccountHolderInfoSchema>

export const AccountHolderUpdateRequestSchema = z.strictObject({
  balancePlatform: z
    .string()
    .meta({
      description:
        'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
    })
    .exactOptional(),
  capabilities: z
    .record(z.string(), AccountHolderCapabilitySchema)
    .meta({
      description:
        'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
    })
    .exactOptional(),
  contactDetails: ContactDetailsSchema.meta({
    description: 'Contact details of the account holder.',
    deprecated: true,
  }).exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the account holder.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
    })
    .exactOptional(),
  migratedAccountHolderCode: z
    .string()
    .meta({
      description:
        'The unique identifier of the migrated account holder in the classic integration.',
      readOnly: true,
    })
    .exactOptional(),
  primaryBalanceAccount: z
    .string()
    .meta({
      description:
        "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
    })
    .exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the account holder.' })
    .exactOptional(),
  status: z
    .enum(['active', 'closed', 'suspended'])
    .meta({
      description:
        'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
    })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
    })
    .exactOptional(),
  verificationDeadlines: z
    .array(VerificationDeadlineSchema)
    .meta({
      description:
        'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
      readOnly: true,
    })
    .exactOptional(),
})

export type AccountHolderUpdateRequestSchema = z.infer<typeof AccountHolderUpdateRequestSchema>

export const ActiveNetworkTokensRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z.int32().meta({ description: 'The number of tokens.' }).exactOptional(),
})

export type ActiveNetworkTokensRestrictionSchema = z.infer<
  typeof ActiveNetworkTokensRestrictionSchema
>

export const AdditionalBankIdentificationSchema = z.strictObject({
  code: z
    .string()
    .meta({ description: 'The value of the additional bank identification.' })
    .exactOptional(),
  type: z
    .enum(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber'])
    .meta({
      description:
        'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
    })
    .exactOptional(),
})

export type AdditionalBankIdentificationSchema = z.infer<typeof AdditionalBankIdentificationSchema>

export const AdditionalBankIdentificationRequirementSchema = z.strictObject({
  additionalBankIdentificationType: z
    .enum(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber'])
    .meta({
      description:
        'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description of the additional bank identification requirement.' })
    .exactOptional(),
  type: z
    .literal('additionalBankIdentificationRequirement')
    .default('additionalBankIdentificationRequirement')
    .meta({ description: '**additionalBankIdentificationRequirement**' }),
})

export type AdditionalBankIdentificationRequirementSchema = z.infer<
  typeof AdditionalBankIdentificationRequirementSchema
>

export const AddressRequirementSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'Specifies the required address related fields for a particular route.' })
    .exactOptional(),
  requiredAddressFields: z
    .array(z.enum(['city', 'country', 'line1', 'postalCode', 'stateOrProvince']))
    .meta({ description: 'List of address fields.' })
    .exactOptional(),
  type: z
    .literal('addressRequirement')
    .default('addressRequirement')
    .meta({ description: '**addressRequirement**' }),
})

export type AddressRequirementSchema = z.infer<typeof AddressRequirementSchema>

export const AmountMinMaxRequirementSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'Specifies the eligible amounts for a particular route.' })
    .exactOptional(),
  max: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Maximum amount.' })
    .exactOptional(),
  min: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Minimum amount.' })
    .exactOptional(),
  type: z
    .literal('amountMinMaxRequirement')
    .default('amountMinMaxRequirement')
    .meta({ description: '**amountMinMaxRequirement**' }),
})

export type AmountMinMaxRequirementSchema = z.infer<typeof AmountMinMaxRequirementSchema>

export const AmountNonZeroDecimalsRequirementSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description:
        'Specifies for which routes the amount in a transfer request must have no non-zero decimal places, so the transfer can only be processed if the amount consists of round numbers.',
    })
    .exactOptional(),
  type: z
    .literal('amountNonZeroDecimalsRequirement')
    .default('amountNonZeroDecimalsRequirement')
    .meta({ description: '**amountNonZeroDecimalsRequirement**' }),
})

export type AmountNonZeroDecimalsRequirementSchema = z.infer<
  typeof AmountNonZeroDecimalsRequirementSchema
>

export const AssociationDelegatedAuthenticationDataSchema = z.strictObject({
  sdkOutput: z
    .string()
    .max(20000)
    .meta({
      description:
        'A base64-encoded block with the data required to authenticate the request. You obtain this information by using our authentication SDK.',
    }),
})

export type AssociationDelegatedAuthenticationDataSchema = z.infer<
  typeof AssociationDelegatedAuthenticationDataSchema
>

export const AssociationFinaliseRequestSchema = z.strictObject({
  ids: z
    .array(z.string())
    .meta({
      description:
        'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
    }),
  strongCustomerAuthentication: AssociationDelegatedAuthenticationDataSchema.meta({
    description:
      'Contains authentication information required to associate the resource with the SCA device.',
  }),
  type: z
    .literal('PaymentInstrument')
    .meta({
      description:
        'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
    }),
})

export type AssociationFinaliseRequestSchema = z.infer<typeof AssociationFinaliseRequestSchema>

export const AssociationFinaliseResponseSchema = z.strictObject({
  deviceId: z
    .string()
    .meta({
      description: 'The unique identifier of the SCA device you associated with a resource.',
    })
    .exactOptional(),
  ids: z
    .array(z.string())
    .meta({
      description:
        'The list of unique identifiers of the resources that you associated with the SCA device.',
    })
    .exactOptional(),
  type: z
    .literal('PAYMENT_INSTRUMENT')
    .meta({ description: 'The type of resource that you associated with the SCA device.' }),
})

export type AssociationFinaliseResponseSchema = z.infer<typeof AssociationFinaliseResponseSchema>

export const AssociationInitiateRequestSchema = z.strictObject({
  ids: z
    .array(z.string())
    .meta({
      description:
        'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
    }),
  type: z
    .literal('PaymentInstrument')
    .meta({
      description:
        'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
    }),
})

export type AssociationInitiateRequestSchema = z.infer<typeof AssociationInitiateRequestSchema>

export const AssociationInitiateResponseSchema = z.strictObject({
  sdkInput: z
    .string()
    .max(20000)
    .meta({
      description:
        'A string that you must pass to the authentication SDK to continue with the association process.',
    })
    .exactOptional(),
})

export type AssociationInitiateResponseSchema = z.infer<typeof AssociationInitiateResponseSchema>

export const AuthenticationSchema = z.strictObject({
  email: z
    .string()
    .meta({ description: 'The email address where the one-time password (OTP) is sent.' })
    .exactOptional(),
  password: z
    .string()
    .min(1)
    .max(30)
    .meta({
      description:
        'The password used for 3D Secure password-based authentication. The value must be between 1 to 30 characters and must only contain the following supported characters.\n\n* Characters between **a-z**, **A-Z**, and **0-9**\n\n* Special characters: **äöüßÄÖÜ+-*/ç%()=?!~#\'",;:$&àùòâôûáúó**',
    })
    .exactOptional(),
  phone: PhoneSchema.meta({
    description:
      'The phone number where the one-time password (OTP) is sent.\n\nThis object must have:\n\n* A `type` set to **mobile**.\n\n* A `number` with a valid country code.\n\n* A `number` with more than 4 digits, excluding the country code.\n\n>Make sure to verify that the card user owns the phone number.',
  }).exactOptional(),
})

export type AuthenticationSchema = z.infer<typeof AuthenticationSchema>

export const BRLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(1)
    .max(10)
    .meta({ description: 'The bank account number, without separators or whitespace.' }),
  bankCode: z
    .string()
    .length(3)
    .meta({ description: 'The 3-digit bank code, with leading zeros.' }),
  branchNumber: z
    .string()
    .min(1)
    .max(4)
    .meta({ description: 'The bank account branch number, without separators or whitespace.' }),
  ispb: z
    .string()
    .length(8)
    .meta({ description: 'The 8-digit ISPB, with leading zeros.' })
    .exactOptional(),
  type: z.literal('brLocal').default('brLocal').meta({ description: '**brLocal**' }),
})

export type BRLocalAccountIdentificationSchema = z.infer<typeof BRLocalAccountIdentificationSchema>

export const BalanceSchema = z.strictObject({
  available: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The balance available for use.' }),
  balance: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The sum of the transactions that have already been settled.' }),
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    }),
  pending: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The sum of the transactions that will be settled in the future.' })
    .exactOptional(),
  pendingAvailable: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The balance that will become the available balance after the pending balance is settled.\n\nThe pending available balance is equal to the lower of the following:\n- The `pending` balance\n- The `pending` balance plus the `available` balance.',
    })
    .exactOptional(),
  reserved: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The balance currently held in reserve.' }),
})

export type BalanceSchema = z.infer<typeof BalanceSchema>

export const PlatformPaymentConfigurationSchema = z.strictObject({
  salesDayClosingTime: z
    .string()
    .regex(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/)
    .meta({
      description:
        'Specifies at what time a sales day ends for this account.\n\nPossible values: Time in **"HH:MM"** format. **HH** ranges from **00** to **07**. **MM** must be **00**.\n\nDefault value: **"00:00"**.',
    })
    .exactOptional(),
  settlementDelayDays: z
    .int32()
    .meta({
      description:
        'Specifies after how many business days the funds in a settlement batch are made available in this balance account. Requires Custom Sales Day Payout to be enabled for your balance account. Contact your account manager or implementation manager to enable this.\n\nPossible values: **1** to **20**, or **null**.\n\nDefault value: **null**.',
    })
    .exactOptional(),
})

export type PlatformPaymentConfigurationSchema = z.infer<typeof PlatformPaymentConfigurationSchema>

export const BalanceAccountSchema = z.strictObject({
  accountHolderId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    }),
  balances: z
    .array(BalanceSchema)
    .meta({ description: 'List of balances with the amount and currency.' })
    .exactOptional(),
  defaultCurrencyCode: z
    .string()
    .meta({
      description:
        'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
    })
    .exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({
      description:
        'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the balance account.' }),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
    })
    .exactOptional(),
  migratedAccountCode: z
    .string()
    .meta({
      description:
        'The unique identifier of the account of the migrated account holder in the classic integration.',
      readOnly: true,
    })
    .exactOptional(),
  platformPaymentConfiguration: PlatformPaymentConfigurationSchema.meta({
    description:
      'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
  }).exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the balance account, maximum 150 characters.' })
    .exactOptional(),
  status: z
    .enum(['active', 'closed', 'inactive', 'suspended'])
    .meta({ description: 'The status of the balance account, set to **active** by default. \n' })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
    })
    .exactOptional(),
})

export type BalanceAccountSchema = z.infer<typeof BalanceAccountSchema>

export const BalanceAccountBaseSchema = z.strictObject({
  accountHolderId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    }),
  defaultCurrencyCode: z
    .string()
    .meta({
      description:
        'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
    })
    .exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({
      description:
        'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the balance account.' }),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
    })
    .exactOptional(),
  migratedAccountCode: z
    .string()
    .meta({
      description:
        'The unique identifier of the account of the migrated account holder in the classic integration.',
      readOnly: true,
    })
    .exactOptional(),
  platformPaymentConfiguration: PlatformPaymentConfigurationSchema.meta({
    description:
      'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
  }).exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the balance account, maximum 150 characters.' })
    .exactOptional(),
  status: z
    .enum(['active', 'closed', 'inactive', 'suspended'])
    .meta({ description: 'The status of the balance account, set to **active** by default. \n' })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
    })
    .exactOptional(),
})

export type BalanceAccountBaseSchema = z.infer<typeof BalanceAccountBaseSchema>

export const BalanceAccountInfoSchema = z.strictObject({
  accountHolderId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    }),
  defaultCurrencyCode: z
    .string()
    .meta({
      description:
        'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
    })
    .exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({
      description:
        'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
    })
    .exactOptional(),
  migratedAccountCode: z
    .string()
    .meta({
      description:
        'The unique identifier of the account of the migrated account holder in the classic integration.',
      readOnly: true,
    })
    .exactOptional(),
  platformPaymentConfiguration: PlatformPaymentConfigurationSchema.meta({
    description:
      'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
  }).exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the balance account, maximum 150 characters.' })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
    })
    .exactOptional(),
})

export type BalanceAccountInfoSchema = z.infer<typeof BalanceAccountInfoSchema>

export const BalanceAccountUpdateRequestSchema = z.strictObject({
  accountHolderId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    })
    .exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({
      description:
        'A human-readable description of the balance account. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
    })
    .exactOptional(),
  platformPaymentConfiguration: PlatformPaymentConfigurationSchema.meta({
    description:
      'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
  }).exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference to the balance account.' })
    .exactOptional(),
  status: z
    .enum(['active', 'closed', 'inactive', 'suspended'])
    .meta({
      description:
        'The status of the balance account. Payment instruments linked to the balance account can only be used if the balance account status is **active**.\n\nPossible values: **active**, **closed**, **suspended**.',
    })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
    })
    .exactOptional(),
})

export type BalanceAccountUpdateRequestSchema = z.infer<typeof BalanceAccountUpdateRequestSchema>

export const BalancePlatformSchema = z.strictObject({
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description of the balance platform.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the balance platform.' }),
  status: z
    .string()
    .meta({
      description:
        'The status of the balance platform.\n\nPossible values: **Active**, **Inactive**, **Closed**, **Suspended**.',
    })
    .exactOptional(),
})

export type BalancePlatformSchema = z.infer<typeof BalancePlatformSchema>

export const SweepCounterpartySchema = z.strictObject({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the destination or source [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).\n\n > If you are updating the counterparty from a transfer instrument to a balance account, set `transferInstrumentId` to **null**.',
    })
    .exactOptional(),
  merchantAccount: z
    .string()
    .meta({
      description:
        'The merchant account that will be the source of funds.\n\nYou can only use this parameter with sweeps of `type` **pull** and if you are processing payments with Adyen.',
    })
    .exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the destination or source [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) depending on the sweep `type`\n\n. To set up automated top-up sweeps to balance accounts in your [marketplace](https://docs.adyen.com/marketplaces/top-up-balance-account/#before-you-begin) or [platform](https://docs.adyen.com/platforms/top-up-balance-account/#before-you-begin), use this parameter in combination with a `merchantAccount` and a sweep `type` of **pull**.\n\nTop-up sweeps start a direct debit request from the source transfer instrument. Contact Adyen Support to enable this feature.> If you are updating the counterparty from a balance account to a transfer instrument, set `balanceAccountId` to **null**.',
    })
    .exactOptional(),
})

export type SweepCounterpartySchema = z.infer<typeof SweepCounterpartySchema>

export const SweepScheduleSchema = z.strictObject({
  cronExpression: z
    .string()
    .meta({
      description:
        'A [cron expression](https://en.wikipedia.org/wiki/Cron#CRON_expression) that is used to set the sweep schedule. The schedule uses the time zone of the balance account. \nFor example, **30 17 * * MON** schedules a sweep every Monday at 17:30.\n\nThe expression must have five values separated by a single space in the following order:\n\n* Minute: **0-59**\n\n* Hour: **0-23**\n\n* Day of the month: **1-31**\n\n* Month: **1-12** or **JAN-DEC**\n\n* Day of the week: **0-7** (0 and 7 are Sunday) or **MON-SUN**.\n\nThe following non-standard characters are supported: **&ast;**, **L**, **#**, **W** and **/**. See [crontab guru](https://crontab.guru/) for more examples.\n\nRequired when `type` is **cron**.\n',
    })
    .exactOptional(),
  type: z
    .enum(['daily', 'weekly', 'monthly', 'balance', 'cron'])
    .meta({
      description:
        'The schedule type.\n\nPossible values:\n\n* **cron**: push out funds based on a `cronExpression`.\n\n* **daily**: push out funds daily at 07:00 AM CET.\n\n* **weekly**: push out funds every Monday at 07:00 AM CET.\n\n* **monthly**: push out funds every first of the month at 07:00 AM CET.\n\n* **balance**: execute the sweep instantly if the `triggerAmount` is reached.\n',
    }),
})

export type SweepScheduleSchema = z.infer<typeof SweepScheduleSchema>

export const SweepConfigurationV2Schema = z.strictObject({
  category: z
    .enum(['bank', 'internal', 'platformPayment'])
    .meta({
      description:
        'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
    })
    .exactOptional(),
  counterparty: SweepCounterpartySchema.meta({
    description:
      'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
  }),
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
    }),
  description: z
    .string()
    .meta({
      description:
        "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the sweep.', readOnly: true }),
  priorities: z
    .array(z.enum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']))
    .meta({
      description:
        'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
    })
    .exactOptional(),
  reason: z
    .enum([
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
    ])
    .meta({ description: 'The reason for disabling the sweep.', readOnly: true })
    .exactOptional(),
  reasonDetail: z
    .string()
    .meta({ description: 'The human readable reason for disabling the sweep.', readOnly: true })
    .exactOptional(),
  reference: z
    .string()
    .max(80)
    .meta({ description: 'Your reference for the sweep configuration.' })
    .exactOptional(),
  referenceForBeneficiary: z
    .string()
    .max(80)
    .meta({
      description:
        'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
    })
    .exactOptional(),
  schedule: SweepScheduleSchema.meta({
    description:
      'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
  }),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description:
        'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
    })
    .exactOptional(),
  sweepAmount: AmountSchema.meta({
    description:
      'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
  }).exactOptional(),
  targetAmount: AmountSchema.meta({
    description:
      'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
  }).exactOptional(),
  triggerAmount: AmountSchema.meta({
    description:
      'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
  }).exactOptional(),
  type: z
    .enum(['pull', 'push'])
    .default('push')
    .meta({
      description:
        'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
    })
    .exactOptional(),
})

export type SweepConfigurationV2Schema = z.infer<typeof SweepConfigurationV2Schema>

export const BalanceSweepConfigurationsResponseSchema = z.strictObject({
  hasNext: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the next page.' }),
  hasPrevious: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the previous page.' }),
  sweeps: z
    .array(SweepConfigurationV2Schema)
    .meta({ description: 'List of sweeps associated with the balance account.' }),
})

export type BalanceSweepConfigurationsResponseSchema = z.infer<
  typeof BalanceSweepConfigurationsResponseSchema
>

export const CALocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(5)
    .max(12)
    .meta({
      description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
    }),
  accountType: z
    .enum(['checking', 'savings'])
    .default('checking')
    .meta({
      description:
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    })
    .exactOptional(),
  institutionNumber: z
    .string()
    .length(3)
    .meta({ description: 'The 3-digit institution number, without separators or whitespace.' }),
  transitNumber: z
    .string()
    .length(5)
    .meta({ description: 'The 5-digit transit number, without separators or whitespace.' }),
  type: z.literal('caLocal').default('caLocal').meta({ description: '**caLocal**' }),
})

export type CALocalAccountIdentificationSchema = z.infer<typeof CALocalAccountIdentificationSchema>

export const CZLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(2)
    .max(17)
    .meta({
      description:
        'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    }),
  bankCode: z
    .string()
    .length(4)
    .meta({ description: 'The 4-digit bank code (Kód banky), without separators or whitespace.' }),
  type: z.literal('czLocal').default('czLocal').meta({ description: '**czLocal**' }),
})

export type CZLocalAccountIdentificationSchema = z.infer<typeof CZLocalAccountIdentificationSchema>

export const DKLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(4)
    .max(10)
    .meta({
      description:
        'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    }),
  bankCode: z
    .string()
    .length(4)
    .meta({
      description:
        'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
    }),
  type: z.literal('dkLocal').default('dkLocal').meta({ description: '**dkLocal**' }),
})

export type DKLocalAccountIdentificationSchema = z.infer<typeof DKLocalAccountIdentificationSchema>

export const HKLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(9)
    .max(17)
    .meta({
      description:
        'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    }),
  clearingCode: z
    .string()
    .length(3)
    .meta({ description: 'The 3-digit clearing code, without separators or whitespace.' }),
  type: z.literal('hkLocal').default('hkLocal').meta({ description: '**hkLocal**' }),
})

export type HKLocalAccountIdentificationSchema = z.infer<typeof HKLocalAccountIdentificationSchema>

export const HULocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .length(24)
    .meta({ description: 'The 24-digit bank account number, without separators or whitespace.' }),
  type: z.literal('huLocal').default('huLocal').meta({ description: '**huLocal**' }),
})

export type HULocalAccountIdentificationSchema = z.infer<typeof HULocalAccountIdentificationSchema>

export const IbanAccountIdentificationSchema = z.strictObject({
  bic: z
    .string()
    .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." })
    .exactOptional(),
  iban: z
    .string()
    .meta({
      description:
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    }),
  type: z.literal('iban').default('iban').meta({ description: '**iban**' }),
})

export type IbanAccountIdentificationSchema = z.infer<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .length(11)
    .meta({ description: 'The 11-digit bank account number, without separators or whitespace.' }),
  type: z.literal('noLocal').default('noLocal').meta({ description: '**noLocal**' }),
})

export type NOLocalAccountIdentificationSchema = z.infer<typeof NOLocalAccountIdentificationSchema>

export const NZLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(15)
    .max(16)
    .meta({
      description:
        'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    }),
  type: z.literal('nzLocal').default('nzLocal').meta({ description: '**nzLocal**' }),
})

export type NZLocalAccountIdentificationSchema = z.infer<typeof NZLocalAccountIdentificationSchema>

export const NumberAndBicAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .max(34)
    .meta({
      description:
        'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    }),
  additionalBankIdentification: AdditionalBankIdentificationSchema.meta({
    description:
      'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
  }).exactOptional(),
  bic: z
    .string()
    .min(8)
    .max(11)
    .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
  type: z.literal('numberAndBic').default('numberAndBic').meta({ description: '**numberAndBic**' }),
})

export type NumberAndBicAccountIdentificationSchema = z.infer<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .length(26)
    .meta({
      description:
        'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    }),
  type: z.literal('plLocal').default('plLocal').meta({ description: '**plLocal**' }),
})

export type PLLocalAccountIdentificationSchema = z.infer<typeof PLLocalAccountIdentificationSchema>

export const SELocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(7)
    .max(10)
    .meta({
      description:
        'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    }),
  clearingNumber: z
    .string()
    .min(4)
    .max(5)
    .meta({
      description:
        'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    }),
  type: z.literal('seLocal').default('seLocal').meta({ description: '**seLocal**' }),
})

export type SELocalAccountIdentificationSchema = z.infer<typeof SELocalAccountIdentificationSchema>

export const SGLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(4)
    .max(19)
    .meta({
      description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
    }),
  bic: z
    .string()
    .min(8)
    .max(11)
    .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
  type: z
    .literal('sgLocal')
    .default('sgLocal')
    .meta({ description: '**sgLocal**' })
    .exactOptional(),
})

export type SGLocalAccountIdentificationSchema = z.infer<typeof SGLocalAccountIdentificationSchema>

export const UKLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .length(8)
    .meta({ description: 'The 8-digit bank account number, without separators or whitespace.' }),
  sortCode: z
    .string()
    .length(6)
    .meta({
      description:
        'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    }),
  type: z.literal('ukLocal').default('ukLocal').meta({ description: '**ukLocal**' }),
})

export type UKLocalAccountIdentificationSchema = z.infer<typeof UKLocalAccountIdentificationSchema>

export const USLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(2)
    .max(18)
    .meta({ description: 'The bank account number, without separators or whitespace.' }),
  accountType: z
    .enum(['checking', 'savings'])
    .default('checking')
    .meta({
      description:
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    })
    .exactOptional(),
  routingNumber: z
    .string()
    .length(9)
    .meta({
      description:
        'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    }),
  type: z.literal('usLocal').default('usLocal').meta({ description: '**usLocal**' }),
})

export type USLocalAccountIdentificationSchema = z.infer<typeof USLocalAccountIdentificationSchema>

export const BankAccountSchema = z.strictObject({
  accountIdentification: z
    .xor([
      z.intersection(AULocalAccountIdentificationSchema, z.object({ type: z.literal('auLocal') })),
      z.intersection(BRLocalAccountIdentificationSchema, z.object({ type: z.literal('brLocal') })),
      z.intersection(CALocalAccountIdentificationSchema, z.object({ type: z.literal('caLocal') })),
      z.intersection(CZLocalAccountIdentificationSchema, z.object({ type: z.literal('czLocal') })),
      z.intersection(DKLocalAccountIdentificationSchema, z.object({ type: z.literal('dkLocal') })),
      z.intersection(HKLocalAccountIdentificationSchema, z.object({ type: z.literal('hkLocal') })),
      z.intersection(HULocalAccountIdentificationSchema, z.object({ type: z.literal('huLocal') })),
      z.intersection(IbanAccountIdentificationSchema, z.object({ type: z.literal('iban') })),
      z.intersection(NOLocalAccountIdentificationSchema, z.object({ type: z.literal('noLocal') })),
      z.intersection(NZLocalAccountIdentificationSchema, z.object({ type: z.literal('nzLocal') })),
      z.intersection(
        NumberAndBicAccountIdentificationSchema,
        z.object({ type: z.literal('numberAndBic') }),
      ),
      z.intersection(PLLocalAccountIdentificationSchema, z.object({ type: z.literal('plLocal') })),
      z.intersection(SELocalAccountIdentificationSchema, z.object({ type: z.literal('seLocal') })),
      z.intersection(SGLocalAccountIdentificationSchema, z.object({ type: z.literal('sgLocal') })),
      z.intersection(UKLocalAccountIdentificationSchema, z.object({ type: z.literal('ukLocal') })),
      z.intersection(USLocalAccountIdentificationSchema, z.object({ type: z.literal('usLocal') })),
    ])
    .meta({
      description:
        'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
    }),
})

export type BankAccountSchema = z.infer<typeof BankAccountSchema>

export const BankAccountDetailsSchema = z.strictObject({
  accountNumber: z
    .string()
    .meta({ description: 'The bank account number, without separators or whitespace.' })
    .exactOptional(),
  accountType: z
    .string()
    .default('checking')
    .meta({
      description:
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    })
    .exactOptional(),
  branchNumber: z
    .string()
    .meta({ description: 'The bank account branch number, without separators or whitespace' })
    .exactOptional(),
  formFactor: z
    .string()
    .default('physical')
    .meta({
      description:
        'Business accounts with a `formFactor` value of **physical** are business accounts issued under the central bank of that country. The default value is **physical** for NL, US, and UK business accounts. \n\nAdyen creates a local IBAN for business accounts when the `formFactor` value is set to **virtual**. The local IBANs that are supported are for DE and FR, which reference a physical NL account, with funds being routed through the central bank of NL.',
    })
    .exactOptional(),
  iban: z
    .string()
    .meta({
      description:
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    })
    .exactOptional(),
  routingNumber: z
    .string()
    .meta({
      description:
        'The [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    })
    .exactOptional(),
  sortCode: z
    .string()
    .meta({
      description:
        'The [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    })
    .exactOptional(),
  type: z.string().default('iban').meta({ description: '**iban** or **usLocal** or **ukLocal**' }),
})

export type BankAccountDetailsSchema = z.infer<typeof BankAccountDetailsSchema>

export const BankAccountIdentificationTypeRequirementSchema = z.strictObject({
  bankAccountIdentificationTypes: z
    .array(
      z.enum([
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
    )
    .meta({ description: 'List of bank account identification types: eg.; [iban , numberAndBic]' })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'Specifies the bank account details for a particular route per required field in this object depending on the country of the bank account and the currency of the transfer.',
    })
    .exactOptional(),
  type: z
    .literal('bankAccountIdentificationTypeRequirement')
    .default('bankAccountIdentificationTypeRequirement')
    .meta({ description: '**bankAccountIdentificationTypeRequirement**' }),
})

export type BankAccountIdentificationTypeRequirementSchema = z.infer<
  typeof BankAccountIdentificationTypeRequirementSchema
>

export const BankAccountIdentificationValidationRequestSchema = z.strictObject({
  accountIdentification: z
    .xor([
      z.intersection(AULocalAccountIdentificationSchema, z.object({ type: z.literal('auLocal') })),
      z.intersection(BRLocalAccountIdentificationSchema, z.object({ type: z.literal('brLocal') })),
      z.intersection(CALocalAccountIdentificationSchema, z.object({ type: z.literal('caLocal') })),
      z.intersection(CZLocalAccountIdentificationSchema, z.object({ type: z.literal('czLocal') })),
      z.intersection(DKLocalAccountIdentificationSchema, z.object({ type: z.literal('dkLocal') })),
      z.intersection(HKLocalAccountIdentificationSchema, z.object({ type: z.literal('hkLocal') })),
      z.intersection(HULocalAccountIdentificationSchema, z.object({ type: z.literal('huLocal') })),
      z.intersection(IbanAccountIdentificationSchema, z.object({ type: z.literal('iban') })),
      z.intersection(NOLocalAccountIdentificationSchema, z.object({ type: z.literal('noLocal') })),
      z.intersection(NZLocalAccountIdentificationSchema, z.object({ type: z.literal('nzLocal') })),
      z.intersection(
        NumberAndBicAccountIdentificationSchema,
        z.object({ type: z.literal('numberAndBic') }),
      ),
      z.intersection(PLLocalAccountIdentificationSchema, z.object({ type: z.literal('plLocal') })),
      z.intersection(SELocalAccountIdentificationSchema, z.object({ type: z.literal('seLocal') })),
      z.intersection(SGLocalAccountIdentificationSchema, z.object({ type: z.literal('sgLocal') })),
      z.intersection(UKLocalAccountIdentificationSchema, z.object({ type: z.literal('ukLocal') })),
      z.intersection(USLocalAccountIdentificationSchema, z.object({ type: z.literal('usLocal') })),
    ])
    .meta({ description: 'Bank account identification.' }),
})

export type BankAccountIdentificationValidationRequestSchema = z.infer<
  typeof BankAccountIdentificationValidationRequestSchema
>

export const BankAccountModelSchema = z.strictObject({
  formFactor: z
    .enum(['physical', 'unknown', 'virtual'])
    .nullable()
    .default('physical')
    .meta({
      description:
        'Business accounts with a `formFactor` value of **physical** are business accounts issued under the central bank of that country. The default value is **physical** for NL, US, and UK business accounts. \n\nAdyen creates a local IBAN for business accounts when the `formFactor` value is set to **virtual**. The local IBANs that are supported are for DE and FR, which reference a physical NL account, with funds being routed through the central bank of NL.',
    })
    .exactOptional(),
})

export type BankAccountModelSchema = z.infer<typeof BankAccountModelSchema>

export const BankIdentificationSchema = z.strictObject({
  country: z
    .string()
    .meta({
      description:
        'Two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
    })
    .exactOptional(),
  identification: z.string().meta({ description: 'The bank identification code.' }).exactOptional(),
  identificationType: z
    .enum(['bic', 'iban', 'routingNumber', 'sortCode'])
    .meta({
      description:
        'The type of the identification.\n\nPossible values: **iban**, **routingNumber**, **sortCode**, **bic**.',
    })
    .exactOptional(),
})

export type BankIdentificationSchema = z.infer<typeof BankIdentificationSchema>

export const BrandVariantsRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(z.string())
    .meta({
      description:
        'List of card brand variants.\n\nPossible values: \n\n- **mc**, **mccredit**, **mccommercialcredit_b2b**, **mcdebit**, **mcbusinessdebit**, **mcbusinessworlddebit**, **mcprepaid**, **mcmaestro**\n\n - **visa**, **visacredit**, **visadebit**, **visaprepaid**.\n\nYou can specify a rule for a generic variant. For example, to create a rule for all Mastercard payment instruments, use **mc**. The rule is applied to all payment instruments under **mc**, such as **mcbusinessdebit** and **mcdebit**.\n\n',
    })
    .exactOptional(),
})

export type BrandVariantsRestrictionSchema = z.infer<typeof BrandVariantsRestrictionSchema>

export const BulkAddressSchema = z.strictObject({
  city: z.string().meta({ description: 'The name of the city.' }).exactOptional(),
  company: z.string().meta({ description: 'The name of the company.' }).exactOptional(),
  country: z
    .string()
    .meta({
      description: 'The two-character ISO-3166-1 alpha-2 country code. For example, **US**.',
    }),
  email: z.string().meta({ description: 'The email address.' }).exactOptional(),
  houseNumberOrName: z.string().meta({ description: 'The house number or name.' }).exactOptional(),
  line1: z
    .string()
    .meta({
      description:
        'The name of the street and the number of the building.\n\nFor example: **Simon Carmiggeltstraat 6-50**.',
    })
    .exactOptional(),
  line2: z
    .string()
    .meta({
      description:
        'Additional information about the delivery address. For example, an apartment number.',
    })
    .exactOptional(),
  line3: z
    .string()
    .meta({ description: 'Additional information about the delivery address.' })
    .exactOptional(),
  mobile: z.string().meta({ description: 'The full telephone number.' }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'The recipient’s name (person or contact), for example ‘John Doe’.' })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({
      description:
        'The postal code.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
    })
    .exactOptional(),
  stateOrProvince: z
    .string()
    .meta({
      description:
        'The two-letter ISO 3166-2 state or province code.\n\nMaximum length: 2 characters for addresses in the US.',
    })
    .exactOptional(),
  street: z.string().meta({ description: 'The streetname of the house.' }).exactOptional(),
})

export type BulkAddressSchema = z.infer<typeof BulkAddressSchema>

export const CapitalBalanceSchema = z.strictObject({
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  fee: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Fee amount.' }),
  principal: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Principal amount.' }),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total amount. A sum of principal amount and fee amount.' }),
})

export type CapitalBalanceSchema = z.infer<typeof CapitalBalanceSchema>

export const GrantLimitSchema = z.strictObject({
  amount: AmountSchema.meta({
    description: 'The amount available on the grant account.',
  }).exactOptional(),
})

export type GrantLimitSchema = z.infer<typeof GrantLimitSchema>

export const CapitalGrantAccountSchema = z.strictObject({
  balances: z
    .array(CapitalBalanceSchema)
    .meta({ description: 'The balances of the grant account.' })
    .exactOptional(),
  fundingBalanceAccountId: z
    .string()
    .meta({ description: 'The unique identifier of the balance account used to fund the grant.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The identifier of the grant account.' }).exactOptional(),
  limits: z
    .array(GrantLimitSchema)
    .meta({ description: 'The limits of the grant account.' })
    .exactOptional(),
})

export type CapitalGrantAccountSchema = z.infer<typeof CapitalGrantAccountSchema>

export const CardConfigurationSchema = z.strictObject({
  activation: z
    .string()
    .meta({
      description:
        'The activation label attached to the card that contains the activation instructions.\n\nThis field overrides the activation label design ID defined in the card configuration profile.',
    })
    .exactOptional(),
  activationUrl: z
    .string()
    .max(255)
    .meta({
      description:
        "Your app's URL, if you want to activate cards through your app. For example, **my-app://ref1236a7d**. A QR code is created based on this URL, and is included in the carrier. Before you use this field, reach out to your Adyen contact to set up the QR code process. \n\nMaximum length: 255 characters.",
    })
    .exactOptional(),
  bulkAddress: BulkAddressSchema.meta({
    description: 'Overrides the shipment bulk address defined in the card configuration profile.',
  }).exactOptional(),
  cardImageId: z
    .string()
    .meta({
      description:
        'The unique identifier of the card image. This image is printed on the full front of the card.',
    })
    .exactOptional(),
  carrier: z
    .string()
    .meta({
      description:
        'The letter or packaging to which the card is attached.\n\nThis field overrides the carrier design ID defined in the card configuration profile. ',
    })
    .exactOptional(),
  carrierImageId: z
    .string()
    .meta({
      description:
        'The unique identifier of the carrier image. This image is printed on the letter to which the card is attached.',
    })
    .exactOptional(),
  configurationProfileId: z
    .string()
    .meta({
      description:
        'The unique identifier of the card configuration profile that contains the settings that are applied to the card. For example, the envelope and PIN mailer designs or the logistics company handling the shipment.\n\nYou can override some of the existing settings in the configuration profile by providing the corresponding fields in the `configuration` object. For example, send the `shipmentMethod` to override the logistics company defined in the card configuration profile.',
    }),
  currency: z
    .string()
    .meta({
      description:
        'The three-letter [ISO-4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the card. For example, **EUR**.\n\nThis field overrides the existing currency setting on the card configuration profile.',
    })
    .exactOptional(),
  envelope: z
    .string()
    .meta({
      description: 'Overrides the envelope design ID defined in the card configuration profile. ',
    })
    .exactOptional(),
  insert: z
    .string()
    .meta({
      description:
        'Any additional material, such as marketing material, that is shipped together with the card.\n\nThis field overrides the insert design ID defined in the card configuration profile.',
    })
    .exactOptional(),
  language: z
    .string()
    .meta({
      description:
        'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code of the card. For example, **en**.',
    })
    .exactOptional(),
  logoImageId: z
    .string()
    .meta({
      description:
        'The unique identifier of the logo image. This image is printed on the partial front of the card, for example, a logo on the upper right corner.',
    })
    .exactOptional(),
  pinMailer: z
    .string()
    .meta({
      description:
        'The letter on which the PIN of the card is printed.\n\nThis field overrides the PIN mailer design ID defined in the card configuration profile.',
    })
    .exactOptional(),
  printLine: z
    .string()
    .meta({
      description:
        'Print Line.\n\nText printed on the physical card below the cardholder name. You provide the value, which can be up to 26 characters.',
    })
    .exactOptional(),
  shipmentMethod: z
    .string()
    .meta({
      description:
        'The logistics company that ships the card.\n\nThis field overrides the logistics company defined in the card configuration profile.',
    })
    .exactOptional(),
})

export type CardConfigurationSchema = z.infer<typeof CardConfigurationSchema>

export const DeliveryAddressSchema = z.strictObject({
  city: z.string().meta({ description: 'The name of the city.' }).exactOptional(),
  country: z
    .string()
    .meta({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n>If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
  line1: z
    .string()
    .meta({
      description:
        'The name of the street. Do not include the number of the building.\n\nFor example, if the address is Simon Carmiggeltstraat 6-50, provide **Simon Carmiggeltstraat**.',
    })
    .exactOptional(),
  line2: z
    .string()
    .meta({
      description:
        'The number of the building.\n\nFor example, if the address is Simon Carmiggeltstraat 6-50, provide **6-50**.',
    })
    .exactOptional(),
  line3: z
    .string()
    .meta({ description: 'Additional information about the delivery address.' })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({
      description:
        'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.',
    })
    .exactOptional(),
  stateOrProvince: z
    .string()
    .meta({
      description:
        'The state or province code, maximum 3 characters. For example, **CA** for California in the US or **ON** for Ontario in Canada.\n> Required for the US and Canada.',
    })
    .exactOptional(),
})

export type DeliveryAddressSchema = z.infer<typeof DeliveryAddressSchema>

export const NameSchema = z.strictObject({
  firstName: z.string().max(80).meta({ description: 'The first name.' }),
  lastName: z.string().max(80).meta({ description: 'The last name.' }),
})

export type NameSchema = z.infer<typeof NameSchema>

export const PhoneNumberSchema = z.strictObject({
  phoneCountryCode: z
    .string()
    .meta({
      description:
        'The two-character ISO-3166-1 alpha-2 country code of the phone number.\nFor example, **US** or **NL**.',
    })
    .exactOptional(),
  phoneNumber: z
    .string()
    .meta({
      description:
        'The phone number.\nThe inclusion of the phone number country code is not necessary.',
    })
    .exactOptional(),
  phoneType: z
    .enum(['Fax', 'Landline', 'Mobile', 'SIP'])
    .meta({
      description:
        'The type of the phone number.\nPossible values: **Landline**, **Mobile**, **SIP**, **Fax**.',
    })
    .exactOptional(),
})

export type PhoneNumberSchema = z.infer<typeof PhoneNumberSchema>

export const DeliveryContactSchema = z.strictObject({
  address: DeliveryAddressSchema.meta({ description: 'The address of the contact.' }),
  company: z.string().meta({ description: 'The company name of the contact.' }).exactOptional(),
  email: z.string().meta({ description: 'The email address of the contact.' }).exactOptional(),
  fullPhoneNumber: z
    .string()
    .meta({
      description:
        'The full phone number of the contact provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
    })
    .exactOptional(),
  name: NameSchema.meta({ description: 'The name of the contact.' }),
  phoneNumber: PhoneNumberSchema.meta({
    description: 'The phone number of the contact.',
  }).exactOptional(),
  webAddress: z.string().meta({ description: "The URL of the contact's website." }).exactOptional(),
})

export type DeliveryContactSchema = z.infer<typeof DeliveryContactSchema>

export const ExpirySchema = z.strictObject({
  month: z
    .string()
    .meta({ description: 'The month in which the card will expire.' })
    .exactOptional(),
  year: z.string().meta({ description: 'The year in which the card will expire.' }).exactOptional(),
})

export type ExpirySchema = z.infer<typeof ExpirySchema>

export const CardSchema = z.strictObject({
  authentication: AuthenticationSchema.meta({
    description:
      "Contains the card user's password and mobile phone number. This is required when you issue cards that can be used to make online payments within the EEA and the UK, or can be added to digital wallets. Refer to [3D Secure and digital wallets](https://docs.adyen.com/issuing/3d-secure-and-wallets) for more information.",
  }).exactOptional(),
  bin: z
    .string()
    .meta({ description: 'The bank identification number (BIN) of the card number.' })
    .exactOptional(),
  brand: z
    .string()
    .meta({
      description:
        'The brand of the physical or the virtual card.\nPossible values: **visa**, **mc**.',
    }),
  brandVariant: z
    .string()
    .meta({
      description:
        'The brand variant of the physical or the virtual card. For example, **visadebit** or **mcprepaid**.\n>Reach out to your Adyen contact to get the values relevant for your integration.',
    }),
  cardholderName: z
    .string()
    .max(26)
    .meta({ description: 'The name of the cardholder.\n Maximum length: 26 characters.' }),
  configuration: CardConfigurationSchema.meta({
    description:
      'Contains information about the configuration profile for your cards. The configuration profile consists of settings required when creating a physical or a virtual card. You identify a configuration profile with its `configurationProfileId`.\n\nWhen you provide this field in a request, you can override the settings of an existing configuration profile.\n\nReach out to your Adyen contact to get the values that you can send in this object.',
  }).exactOptional(),
  cvc: z
    .string()
    .meta({
      description:
        'The CVC2 value of the card.\n> The CVC2 is not sent by default. This is only returned in the `POST` response for single-use virtual cards.',
    })
    .exactOptional(),
  deliveryContact: DeliveryContactSchema.meta({
    description: 'The delivery contact (name and address) for physical card delivery.',
  }).exactOptional(),
  expiration: ExpirySchema.meta({
    description: 'The expiration date of the card.',
  }).exactOptional(),
  formFactor: z
    .enum(['physical', 'unknown', 'virtual'])
    .meta({
      description: 'The form factor of the card.\nPossible values: **virtual**, **physical**.',
    }),
  lastFour: z
    .string()
    .meta({ description: 'Last last four digits of the card number.' })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description:
        'The primary account number (PAN) of the card.\n> The PAN is masked by default and returned only for single-use virtual cards.',
      readOnly: true,
    })
    .exactOptional(),
  threeDSecure: z
    .string()
    .meta({
      description:
        'The 3DS configuration of the physical or the virtual card. Possible values: **fullySupported**, **secureCorporate**.\n> Reach out to your Adyen contact to get the values relevant for your integration.',
    })
    .exactOptional(),
  usage: z
    .string()
    .meta({
      description:
        'Specifies how many times the card can be used. Possible values: **singleUse**, **multiUse**.\n\n> Reach out to your Adyen contact to determine the value relevant for your integration.',
    })
    .exactOptional(),
})

export type CardSchema = z.infer<typeof CardSchema>

export const CardInfoSchema = z.strictObject({
  authentication: AuthenticationSchema.meta({
    description:
      "Contains the card user's password and mobile phone number. This is required when you issue cards that can be used to make online payments within the EEA and the UK, or can be added to digital wallets. Refer to [3D Secure and digital wallets](https://docs.adyen.com/issuing/3d-secure-and-wallets) for more information.",
  }).exactOptional(),
  brand: z
    .string()
    .meta({
      description:
        'The brand of the physical or the virtual card.\nPossible values: **visa**, **mc**.',
    }),
  brandVariant: z
    .string()
    .meta({
      description:
        'The brand variant of the physical or the virtual card. For example, **visadebit** or **mcprepaid**.\n>Reach out to your Adyen contact to get the values relevant for your integration.',
    }),
  cardholderName: z
    .string()
    .max(26)
    .meta({ description: 'The name of the cardholder.\n Maximum length: 26 characters.' }),
  configuration: CardConfigurationSchema.meta({
    description:
      'Contains information about the configuration profile for your cards. The configuration profile consists of settings required when creating a physical or a virtual card. You identify a configuration profile with its `configurationProfileId`.\n\nWhen you provide this field in a request, you can override the settings of an existing configuration profile.\n\nReach out to your Adyen contact to get the values that you can send in this object.',
  }).exactOptional(),
  deliveryContact: DeliveryContactSchema.meta({
    description: 'The delivery contact (name and address) for physical card delivery.',
  }).exactOptional(),
  formFactor: z
    .enum(['physical', 'unknown', 'virtual'])
    .meta({
      description: 'The form factor of the card.\nPossible values: **virtual**, **physical**.',
    }),
  threeDSecure: z
    .string()
    .meta({
      description:
        'The 3DS configuration of the physical or the virtual card. Possible values: **fullySupported**, **secureCorporate**.\n> Reach out to your Adyen contact to get the values relevant for your integration.',
    })
    .exactOptional(),
  usage: z
    .string()
    .meta({
      description:
        'Specifies how many times the card can be used. Possible values: **singleUse**, **multiUse**.\n\n> Reach out to your Adyen contact to determine the value relevant for your integration.',
    })
    .exactOptional(),
})

export type CardInfoSchema = z.infer<typeof CardInfoSchema>

export const CardOrderSchema = z.strictObject({
  beginDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the card order is created.' })
    .exactOptional(),
  cardManufacturingProfileId: z
    .string()
    .meta({ description: 'The unique identifier of the card manufacturer profile.' })
    .exactOptional(),
  closedDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the card order processing ends.' })
    .exactOptional(),
  endDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date when you manually closed the card order.\n\nCard orders are automatically closed by the end of the day it was created. If you manually closed it beforehand, the closing date is shown as the `endDate`.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the card order.' }).exactOptional(),
  lockDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the card order processing begins.' })
    .exactOptional(),
  serviceCenter: z.string().meta({ description: 'The service center.' }).exactOptional(),
  status: z
    .enum(['closed', 'open'])
    .meta({
      description: 'The status of the card order.\n\nPossible values: **Open**, **Closed**.',
    })
    .exactOptional(),
})

export type CardOrderSchema = z.infer<typeof CardOrderSchema>

export const CardOrderItemDeliveryStatusSchema = z.strictObject({
  errorMessage: z.string().meta({ description: 'An error message.' }).exactOptional(),
  status: z
    .enum([
      'created',
      'delivered',
      'notApplicable',
      'processing',
      'produced',
      'rejected',
      'shipped',
      'unknown',
    ])
    .meta({ description: 'The status of the PIN delivery.' })
    .exactOptional(),
  trackingNumber: z
    .string()
    .meta({ description: 'The tracking number of the PIN delivery.' })
    .exactOptional(),
})

export type CardOrderItemDeliveryStatusSchema = z.infer<typeof CardOrderItemDeliveryStatusSchema>

export const CardOrderItemSchema = z.strictObject({
  balancePlatform: z
    .string()
    .meta({ description: 'The unique identifier of the balance platform.' })
    .exactOptional(),
  card: CardOrderItemDeliveryStatusSchema.meta({
    description:
      'The status of the card delivery.\n\nPossible values: **created**, **rejected**, **processing**, **produced**, **shipped**, **delivered**, **notApplicable**, **unknown**. ',
  }).exactOptional(),
  cardOrderItemId: z
    .string()
    .meta({ description: 'The unique identifier of the card order item.' })
    .exactOptional(),
  creationDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the resource.', readOnly: true }).exactOptional(),
  paymentInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument related to the card order item.',
    })
    .exactOptional(),
  pin: CardOrderItemDeliveryStatusSchema.meta({
    description: 'Contains information about the status of the PIN delivery.',
  }).exactOptional(),
  shippingMethod: z
    .string()
    .meta({ description: 'The shipping method used to deliver the card or the PIN.' })
    .exactOptional(),
})

export type CardOrderItemSchema = z.infer<typeof CardOrderItemSchema>

export const CounterpartySchema = z.strictObject({
  bankAccount: BankAccountSchema.meta({
    description: 'Contains information about the bank account.',
  }).exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
    })
    .exactOptional(),
})

export type CounterpartySchema = z.infer<typeof CounterpartySchema>

export const CounterpartyBankRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(BankIdentificationSchema)
    .meta({ description: 'The list of counterparty bank institutions to be evaluated.' })
    .exactOptional(),
})

export type CounterpartyBankRestrictionSchema = z.infer<typeof CounterpartyBankRestrictionSchema>

export const CounterpartyTypesRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(z.enum(['balanceAccount', 'bankAccount', 'card', 'transferInstrument']))
    .meta({ description: 'The list of counterparty types to be evaluated.' })
    .exactOptional(),
})

export type CounterpartyTypesRestrictionSchema = z.infer<typeof CounterpartyTypesRestrictionSchema>

export const CountriesRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(z.string())
    .meta({
      description:
        'List of two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes.',
    })
    .exactOptional(),
})

export type CountriesRestrictionSchema = z.infer<typeof CountriesRestrictionSchema>

export const CreateSweepConfigurationV2Schema = z.strictObject({
  category: z
    .enum(['bank', 'internal', 'platformPayment'])
    .meta({
      description:
        'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
    })
    .exactOptional(),
  counterparty: SweepCounterpartySchema.meta({
    description:
      'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
  }),
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
    }),
  description: z
    .string()
    .meta({
      description:
        "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
    })
    .exactOptional(),
  priorities: z
    .array(z.enum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']))
    .meta({
      description:
        'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
    })
    .exactOptional(),
  reason: z
    .enum([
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
    ])
    .meta({ description: 'The reason for disabling the sweep.', readOnly: true })
    .exactOptional(),
  reasonDetail: z
    .string()
    .meta({ description: 'The human readable reason for disabling the sweep.', readOnly: true })
    .exactOptional(),
  reference: z
    .string()
    .max(80)
    .meta({ description: 'Your reference for the sweep configuration.' })
    .exactOptional(),
  referenceForBeneficiary: z
    .string()
    .max(80)
    .meta({
      description:
        'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
    })
    .exactOptional(),
  schedule: SweepScheduleSchema.meta({
    description:
      'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
  }),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description:
        'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
    })
    .exactOptional(),
  sweepAmount: AmountSchema.meta({
    description:
      'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
  }).exactOptional(),
  targetAmount: AmountSchema.meta({
    description:
      'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
  }).exactOptional(),
  triggerAmount: AmountSchema.meta({
    description:
      'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
  }).exactOptional(),
  type: z
    .enum(['pull', 'push'])
    .default('push')
    .meta({
      description:
        'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
    })
    .exactOptional(),
})

export type CreateSweepConfigurationV2Schema = z.infer<typeof CreateSweepConfigurationV2Schema>

export const DayOfWeekRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(z.enum(['friday', 'monday', 'saturday', 'sunday', 'thursday', 'tuesday', 'wednesday']))
    .meta({
      description:
        'List of days of the week.\n\nPossible values: **monday**, **tuesday**, **wednesday**, **thursday**, **friday**, **saturday**, **sunday**.\n\n',
    })
    .exactOptional(),
})

export type DayOfWeekRestrictionSchema = z.infer<typeof DayOfWeekRestrictionSchema>

export const DelegatedAuthenticationDataSchema = z.strictObject({
  sdkOutput: z
    .string()
    .max(20000)
    .meta({
      description:
        'A base64-encoded block with the data required to register the SCA device. You obtain this information by using our authentication SDK.',
    }),
})

export type DelegatedAuthenticationDataSchema = z.infer<typeof DelegatedAuthenticationDataSchema>

export const DeviceSchema = z.strictObject({
  id: z.string().meta({ description: 'The unique identifier of the SCA device.' }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the SCA device. You can show this name to your user to help them identify the device.',
    })
    .exactOptional(),
  paymentInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument that is associated with the SCA device.',
    })
    .exactOptional(),
  type: z
    .enum(['ios', 'android', 'browser'])
    .meta({
      description: 'The type of device.\n\nPossible values: **ios**, **android**, **browser**.',
    })
    .exactOptional(),
})

export type DeviceSchema = z.infer<typeof DeviceSchema>

export const PhoneInfoSchema = z.strictObject({
  hashedNumber: z
    .string()
    .meta({
      description: 'The hashed value of the phone number used to provision the network token.',
    })
    .exactOptional(),
  lastFourDigits: z
    .string()
    .meta({
      description: 'The last four digits of the phone number used to provision the network token.',
    })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description: 'The full phone number of the device used to provision the network token.',
    })
    .exactOptional(),
})

export type PhoneInfoSchema = z.infer<typeof PhoneInfoSchema>

export const DeviceInfoSchema = z.strictObject({
  formFactor: z
    .string()
    .meta({ description: 'The type of device used to provision the network token.' })
    .exactOptional(),
  osName: z
    .string()
    .meta({
      description: 'The operating system of the device used to provision the network token.',
    })
    .exactOptional(),
  phone: PhoneInfoSchema.meta({
    description:
      'The information about the phone number of the device used to provision the the network token. This object is conditionally returned and is available for up to 24 hours after the provisioning request (access to this field requires a specific user role, please contact your Adyen representative to request permission).',
  }).exactOptional(),
})

export type DeviceInfoSchema = z.infer<typeof DeviceInfoSchema>

export const DifferentCurrenciesRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .boolean()
    .meta({
      description:
        'Checks the currency of the payment against the currency of the payment instrument.\n\nPossible values:\n\n- **true**: The currency of the payment is different from the currency of the payment instrument.\n\n- **false**: The currencies are the same.\n\n',
    })
    .exactOptional(),
})

export type DifferentCurrenciesRestrictionSchema = z.infer<
  typeof DifferentCurrenciesRestrictionSchema
>

export const DurationSchema = z.strictObject({
  unit: z
    .enum(['days', 'hours', 'minutes', 'months', 'weeks'])
    .meta({
      description:
        'The unit of time. You can only use **minutes** and **hours** if the `interval.type` is **sliding**.\n\nPossible values: **minutes**, **hours**, **days**, **weeks**, or **months**',
    })
    .exactOptional(),
  value: z
    .int32()
    .meta({
      description:
        'The length of time by the unit. For example, 5 days.\n\nThe maximum duration is 90 days or an equivalent in other units. For example, 3 months.',
    })
    .exactOptional(),
})

export type DurationSchema = z.infer<typeof DurationSchema>

export const EntryModesRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(
      z.enum([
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
    )
    .meta({
      description:
        'List of point-of-sale entry modes.\n\nPossible values: **barcode**, **chip**, **cof**, **contactless**, **magstripe**, **manual**, **ocr**, **server**.\n\n',
    })
    .exactOptional(),
})

export type EntryModesRestrictionSchema = z.infer<typeof EntryModesRestrictionSchema>

export const FeeSchema = z.strictObject({
  amount: AmountSchema.meta({ description: 'Contains the fee amount.' }),
})

export type FeeSchema = z.infer<typeof FeeSchema>

export const NetworkTokenRequestorSchema = z.strictObject({
  id: z.string().meta({ description: 'The id of the network token requestor.' }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the network token requestor.' })
    .exactOptional(),
})

export type NetworkTokenRequestorSchema = z.infer<typeof NetworkTokenRequestorSchema>

export const NetworkTokenSchema = z.strictObject({
  brandVariant: z
    .string()
    .meta({
      description:
        'The card brand variant of the payment instrument associated with the network token. For example, **mc_prepaid_mrw**.',
    })
    .exactOptional(),
  creationDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Date and time when the network token was created, in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) extended format. For example, **2025-03-19T10:15:30+01:00**..',
    })
    .exactOptional(),
  device: DeviceInfoSchema.meta({
    description: 'Contains information about the device used to provision the network token.',
  }).exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the network token.' })
    .exactOptional(),
  paymentInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument to which this network token belongs to.',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive', 'suspended', 'closed'])
    .meta({
      description:
        'The status of the network token. Possible values: **active**, **inactive**, **suspended**, **closed**.',
    })
    .exactOptional(),
  tokenLastFour: z
    .string()
    .meta({ description: 'The last four digits of the network token `id`.' })
    .exactOptional(),
  tokenRequestor: NetworkTokenRequestorSchema.meta({
    description:
      'The token requestor is an entity who requested tokenization of the card for secure payments.',
  }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of network token. For example, **wallet**, **cof**.' })
    .exactOptional(),
})

export type NetworkTokenSchema = z.infer<typeof NetworkTokenSchema>

export const GetNetworkTokenResponseSchema = z.strictObject({
  token: NetworkTokenSchema.meta({ description: 'The details of the network token.' }),
})

export type GetNetworkTokenResponseSchema = z.infer<typeof GetNetworkTokenResponseSchema>

export const GetTaxFormResponseSchema = z.strictObject({
  content: z.string().meta({ description: 'The content of the tax form in Base64 format.' }),
  contentType: z
    .literal('application/pdf')
    .meta({
      description:
        'The content type of the tax form.\n\nPossible values:\n*  **application/pdf**\n\n',
    })
    .exactOptional(),
})

export type GetTaxFormResponseSchema = z.infer<typeof GetTaxFormResponseSchema>

export const RepaymentTermSchema = z.strictObject({
  estimatedDays: z
    .int32()
    .meta({ description: 'The estimated term for repaying the grant, in days.' }),
  maximumDays: z
    .int32()
    .meta({
      description:
        'The maximum term for repaying the grant, in days. Only applies when `contractType` is **loan**.',
    })
    .exactOptional(),
})

export type RepaymentTermSchema = z.infer<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = z.strictObject({
  amount: AmountSchema.meta({ description: 'The amount to be repaid on a 30-day basis.' }),
})

export type ThresholdRepaymentSchema = z.infer<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = z.strictObject({
  basisPoints: z
    .int32()
    .meta({
      description:
        'The repayment that is deducted daily from incoming net volume, in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
    }),
  term: RepaymentTermSchema.meta({
    description: 'An object containing the details of the configuration for repayment term.',
  }).exactOptional(),
  threshold: ThresholdRepaymentSchema.meta({
    description: 'An object containing the details of the 30-day repayment threshold.',
  }).exactOptional(),
})

export type RepaymentSchema = z.infer<typeof RepaymentSchema>

export const GrantOfferSchema = z.strictObject({
  accountHolderId: z
    .string()
    .meta({ description: 'The identifier of the account holder to which the grant is offered.' }),
  amount: AmountSchema.meta({ description: 'The principal amount of the grant.' }).exactOptional(),
  contractType: z
    .enum(['cashAdvance', 'loan'])
    .meta({
      description:
        'The contract type of the grant offer. Possible value: **cashAdvance**, **loan**.',
    })
    .exactOptional(),
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end date of the grant offer validity period.' })
    .exactOptional(),
  fee: FeeSchema.meta({ description: 'Details of the fee configuration.' }).exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the grant offer.' }).exactOptional(),
  repayment: RepaymentSchema.meta({
    description: 'Details of the repayment configuration.',
  }).exactOptional(),
  startsAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The starting date of the grant offer validity period.' })
    .exactOptional(),
})

export type GrantOfferSchema = z.infer<typeof GrantOfferSchema>

export const GrantOffersSchema = z.strictObject({
  grantOffers: z.array(GrantOfferSchema).meta({ description: 'A list of available grant offers.' }),
})

export type GrantOffersSchema = z.infer<typeof GrantOffersSchema>

export const HrefSchema = z.object({ href: z.string().exactOptional() })

export type HrefSchema = z.infer<typeof HrefSchema>

export const IbanAccountIdentificationRequirementSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description:
        'Specifies the allowed prefixes for the international bank account number as defined in the ISO-13616 standard.',
    })
    .exactOptional(),
  ibanPrefixes: z
    .array(z.string())
    .meta({
      description:
        'Contains the list of allowed prefixes for international bank accounts. For example: NL, US, UK.',
    })
    .exactOptional(),
  type: z
    .literal('ibanAccountIdentificationRequirement')
    .default('ibanAccountIdentificationRequirement')
    .meta({ description: '**ibanAccountIdentificationRequirement**' }),
})

export type IbanAccountIdentificationRequirementSchema = z.infer<
  typeof IbanAccountIdentificationRequirementSchema
>

export const InternationalTransactionRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .boolean()
    .meta({
      description:
        'Boolean indicating whether transaction is an international transaction.\n\nPossible values:\n\n- **true**: The transaction is an international transaction.\n\n- **false**: The transaction is a domestic transaction.\n\n',
    })
    .exactOptional(),
})

export type InternationalTransactionRestrictionSchema = z.infer<
  typeof InternationalTransactionRestrictionSchema
>

export const InvalidFieldSchema = z.object({
  message: z.string().meta({ description: 'Description of the validation error.' }),
  name: z.string().meta({ description: 'The field that has an invalid value.' }),
  value: z.string().meta({ description: 'The invalid value.' }),
})

export type InvalidFieldSchema = z.infer<typeof InvalidFieldSchema>

export const JSONObjectSchema = z.object({})

export type JSONObjectSchema = z.infer<typeof JSONObjectSchema>

export const LinkSchema = z.object({
  first: HrefSchema.meta({
    description: 'The link to the first page of the list.',
  }).exactOptional(),
  last: HrefSchema.meta({ description: 'The link to the last page of the list.' }).exactOptional(),
  next: HrefSchema.meta({ description: 'The link to the next page of the list.' }).exactOptional(),
  previous: HrefSchema.meta({
    description: 'The link to the previous page of the list.',
  }).exactOptional(),
  self: HrefSchema.meta({
    description: 'The link to the list page you are currently viewing.',
  }).exactOptional(),
})

export type LinkSchema = z.infer<typeof LinkSchema>

export const ListNetworkTokensResponseSchema = z.strictObject({
  networkTokens: z
    .array(NetworkTokenSchema)
    .meta({ description: 'List of network tokens.' })
    .exactOptional(),
})

export type ListNetworkTokensResponseSchema = z.infer<typeof ListNetworkTokensResponseSchema>

export const MatchingTransactionsRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z.int32().meta({ description: 'The number of transactions.' }).exactOptional(),
})

export type MatchingTransactionsRestrictionSchema = z.infer<
  typeof MatchingTransactionsRestrictionSchema
>

export const MatchingValuesRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(z.enum(['acquirerId', 'amount', 'currency', 'merchantId', 'merchantName']))
    .exactOptional(),
})

export type MatchingValuesRestrictionSchema = z.infer<typeof MatchingValuesRestrictionSchema>

export const MccsRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(z.string())
    .meta({ description: 'List of merchant category codes (MCCs).' })
    .exactOptional(),
})

export type MccsRestrictionSchema = z.infer<typeof MccsRestrictionSchema>

export const MerchantAcquirerPairSchema = z.strictObject({
  acquirerId: z.string().meta({ description: 'The acquirer ID.' }).exactOptional(),
  merchantId: z
    .string()
    .meta({ description: 'The merchant identification number (MID).' })
    .exactOptional(),
})

export type MerchantAcquirerPairSchema = z.infer<typeof MerchantAcquirerPairSchema>

export const StringMatchSchema = z.strictObject({
  operation: z
    .enum(['contains', 'endsWith', 'isEqualTo', 'startsWith'])
    .meta({
      description:
        'The type of string matching operation. Possible values:  **startsWith**, **endsWith**, **isEqualTo**, **contains**,',
    })
    .exactOptional(),
  value: z.string().meta({ description: 'The string to be matched.' }).exactOptional(),
})

export type StringMatchSchema = z.infer<typeof StringMatchSchema>

export const MerchantNamesRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z.array(StringMatchSchema).exactOptional(),
})

export type MerchantNamesRestrictionSchema = z.infer<typeof MerchantNamesRestrictionSchema>

export const MerchantsRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(MerchantAcquirerPairSchema)
    .meta({ description: 'List of merchant ID and acquirer ID pairs.' })
    .exactOptional(),
})

export type MerchantsRestrictionSchema = z.infer<typeof MerchantsRestrictionSchema>

export const NetworkTokenActivationDataRequestSchema = z.strictObject({
  sdkOutput: z
    .string()
    .meta({
      description:
        "A block of data automatically generated by Adyen's SDK for network token provisioning. This `sdkOutput` is required to create provisioning data for the network token.\n\nFor more information, see the repositories for Adyen's SDKs for network token provisioning:\n* [Adyen Apple Pay Provisioning SDK](https://github.com/Adyen/adyen-apple-pay-provisioning-ios).\n* [Adyen Google Wallet Provisioning SDK](https://github.com/Adyen/adyen-issuing-android)",
    })
    .exactOptional(),
})

export type NetworkTokenActivationDataRequestSchema = z.infer<
  typeof NetworkTokenActivationDataRequestSchema
>

export const NetworkTokenActivationDataResponseSchema = z.strictObject({
  sdkInput: z
    .string()
    .meta({
      description:
        "A block of data that contains the activation data for a network token. This `sdkInput` is required to initialize Adyen's SDK for network token provisioning.\n\nFor more information, see the repositories for Adyen's SDKs for network token provisioning:\n* [Adyen Apple Pay Provisioning SDK](https://github.com/Adyen/adyen-apple-pay-provisioning-ios).\n* [Adyen Google Wallet Provisioning SDK](https://github.com/Adyen/adyen-issuing-android)",
    })
    .exactOptional(),
})

export type NetworkTokenActivationDataResponseSchema = z.infer<
  typeof NetworkTokenActivationDataResponseSchema
>

export const PaginatedAccountHoldersResponseSchema = z.strictObject({
  accountHolders: z.array(AccountHolderSchema).meta({ description: 'List of account holders.' }),
  hasNext: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the next page.' }),
  hasPrevious: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the previous page.' }),
})

export type PaginatedAccountHoldersResponseSchema = z.infer<
  typeof PaginatedAccountHoldersResponseSchema
>

export const PaginatedBalanceAccountsResponseSchema = z.strictObject({
  balanceAccounts: z
    .array(BalanceAccountBaseSchema)
    .meta({ description: 'List of balance accounts.' }),
  hasNext: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the next page.' }),
  hasPrevious: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the previous page.' }),
})

export type PaginatedBalanceAccountsResponseSchema = z.infer<
  typeof PaginatedBalanceAccountsResponseSchema
>

export const PaginatedGetCardOrderItemResponseSchema = z.strictObject({
  data: z
    .array(CardOrderItemSchema)
    .meta({ description: 'List of card order items in the card order batch.' }),
  hasNext: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the next page.' }),
  hasPrevious: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the previous page.' }),
})

export type PaginatedGetCardOrderItemResponseSchema = z.infer<
  typeof PaginatedGetCardOrderItemResponseSchema
>

export const PaginatedGetCardOrderResponseSchema = z.strictObject({
  cardOrders: z
    .array(CardOrderSchema)
    .meta({ description: 'Contains objects with information about card orders.' })
    .exactOptional(),
  hasNext: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the next page.' }),
  hasPrevious: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the previous page.' }),
})

export type PaginatedGetCardOrderResponseSchema = z.infer<
  typeof PaginatedGetCardOrderResponseSchema
>

export const PaymentInstrumentSchema = z.strictObject({
  additionalBankAccountIdentifications: z
    .array(
      z.xor([
        z.intersection(IbanAccountIdentificationSchema, z.object({ type: z.literal('iban') })),
      ]),
    )
    .meta({
      description:
        'Contains optional, additional business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
      deprecated: true,
    })
    .exactOptional(),
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    }),
  bankAccount: BankAccountDetailsSchema.meta({
    description:
      'Contains the business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
  }).exactOptional(),
  card: CardSchema.meta({
    description:
      'Contains information about the card payment instrument. Returned when you create a payment instrument with `type` **card**.',
  }).exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the payment instrument, maximum 300 characters.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the payment instrument.' }),
  issuingCountryCode: z
    .string()
    .meta({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    }),
  paymentInstrumentGroupId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
    })
    .exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the payment instrument, maximum 150 characters.' })
    .exactOptional(),
  replacedById: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument that replaced this payment instrument.',
    })
    .exactOptional(),
  replacementOfId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument that is replaced by this payment instrument.',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'closed', 'inactive', 'suspended'])
    .meta({
      description:
        'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
    })
    .exactOptional(),
  statusComment: z
    .string()
    .meta({
      description:
        'The status comment provides additional information for the statusReason of the payment instrument.',
    })
    .exactOptional(),
  statusReason: z
    .enum([
      'accountClosure',
      'damaged',
      'endOfLife',
      'expired',
      'lost',
      'other',
      'stolen',
      'suspectedFraud',
      'transactionRule',
    ])
    .meta({
      description:
        'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
    })
    .exactOptional(),
  type: z
    .enum(['bankAccount', 'card'])
    .meta({
      description: 'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
    }),
})

export type PaymentInstrumentSchema = z.infer<typeof PaymentInstrumentSchema>

export const PaginatedPaymentInstrumentsResponseSchema = z.strictObject({
  hasNext: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the next page.' }),
  hasPrevious: z
    .boolean()
    .meta({ description: 'Indicates whether there are more items on the previous page.' }),
  paymentInstruments: z
    .array(PaymentInstrumentSchema)
    .meta({ description: 'List of payment instruments associated with the balance account.' }),
})

export type PaginatedPaymentInstrumentsResponseSchema = z.infer<
  typeof PaginatedPaymentInstrumentsResponseSchema
>

export const PaymentInstrumentGroupSchema = z.strictObject({
  balancePlatform: z
    .string()
    .meta({
      description:
        'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the payment instrument group belongs.',
    }),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the payment instrument group.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the payment instrument group.' })
    .exactOptional(),
  properties: z
    .record(z.string(), z.string())
    .meta({ description: 'Properties of the payment instrument group.' })
    .exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the payment instrument group.' })
    .exactOptional(),
  txVariant: z.string().meta({ description: 'The tx variant of the payment instrument group.' }),
})

export type PaymentInstrumentGroupSchema = z.infer<typeof PaymentInstrumentGroupSchema>

export const PaymentInstrumentGroupInfoSchema = z.strictObject({
  balancePlatform: z
    .string()
    .meta({
      description:
        'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the payment instrument group belongs.',
    }),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the payment instrument group.' })
    .exactOptional(),
  properties: z
    .record(z.string(), z.string())
    .meta({ description: 'Properties of the payment instrument group.' })
    .exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the payment instrument group.' })
    .exactOptional(),
  txVariant: z.string().meta({ description: 'The tx variant of the payment instrument group.' }),
})

export type PaymentInstrumentGroupInfoSchema = z.infer<typeof PaymentInstrumentGroupInfoSchema>

export const PaymentInstrumentInfoSchema = z.strictObject({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    }),
  bankAccount: BankAccountModelSchema.meta({
    description: 'Contains the business account details.',
  }).exactOptional(),
  card: CardInfoSchema.meta({
    description:
      'Contains information about the card. Required when you create a payment instrument of `type` **card**.',
  }).exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the payment instrument, maximum 300 characters.' })
    .exactOptional(),
  issuingCountryCode: z
    .string()
    .meta({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    }),
  paymentInstrumentGroupId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
    })
    .exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the payment instrument, maximum 150 characters.' })
    .exactOptional(),
  status: z
    .enum(['active', 'closed', 'inactive', 'suspended'])
    .meta({
      description:
        'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
    })
    .exactOptional(),
  statusComment: z
    .string()
    .meta({
      description:
        'The status comment provides additional information for the statusReason of the payment instrument.',
    })
    .exactOptional(),
  statusReason: z
    .enum([
      'accountClosure',
      'damaged',
      'endOfLife',
      'expired',
      'lost',
      'other',
      'stolen',
      'suspectedFraud',
      'transactionRule',
    ])
    .meta({
      description:
        'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
    })
    .exactOptional(),
  type: z
    .enum(['bankAccount', 'card'])
    .meta({
      description: 'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
    }),
})

export type PaymentInstrumentInfoSchema = z.infer<typeof PaymentInstrumentInfoSchema>

export const PaymentInstrumentRequirementSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description:
        'Specifies the requirements for the payment instrument that need to be included in the request for a particular route.',
    })
    .exactOptional(),
  issuingCountryCode: z
    .string()
    .meta({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    })
    .exactOptional(),
  issuingCountryCodes: z
    .array(z.string())
    .meta({
      description:
        'The two-character ISO-3166-1 alpha-2 country code list for payment instruments.',
    })
    .exactOptional(),
  onlyForCrossBalancePlatform: z
    .boolean()
    .meta({
      description:
        'Specifies if the requirement only applies to transfers to another balance platform.',
    })
    .exactOptional(),
  paymentInstrumentType: z
    .enum(['BankAccount', 'Card'])
    .meta({
      description: 'The type of the payment instrument. For example, "BankAccount" or "Card".',
    })
    .exactOptional(),
  type: z
    .literal('paymentInstrumentRequirement')
    .default('paymentInstrumentRequirement')
    .meta({ description: '**paymentInstrumentRequirement**' }),
})

export type PaymentInstrumentRequirementSchema = z.infer<typeof PaymentInstrumentRequirementSchema>

export const PaymentInstrumentRevealInfoSchema = z.strictObject({
  cvc: z.string().meta({ description: 'The CVC2 value of the card.' }),
  expiration: ExpirySchema.meta({ description: 'The expiration date of the card.' }),
  pan: z.string().meta({ description: 'The primary account number (PAN) of the card.' }),
})

export type PaymentInstrumentRevealInfoSchema = z.infer<typeof PaymentInstrumentRevealInfoSchema>

export const PaymentInstrumentRevealRequestSchema = z.strictObject({
  encryptedKey: z
    .string()
    .meta({
      description:
        'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
    }),
  paymentInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
    }),
})

export type PaymentInstrumentRevealRequestSchema = z.infer<
  typeof PaymentInstrumentRevealRequestSchema
>

export const PaymentInstrumentRevealResponseSchema = z.strictObject({
  encryptedData: z.string().meta({ description: 'The data encrypted using the `encryptedKey`.' }),
})

export type PaymentInstrumentRevealResponseSchema = z.infer<
  typeof PaymentInstrumentRevealResponseSchema
>

export const PaymentInstrumentUpdateRequestSchema = z.strictObject({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the balance account associated with this payment instrument.\n>You can only change the balance account ID if the payment instrument has **inactive** status.',
    })
    .exactOptional(),
  card: CardInfoSchema.meta({
    description: 'Object that contains information about the card payment instrument.',
  }).exactOptional(),
  status: z
    .enum(['active', 'closed', 'inactive', 'suspended'])
    .meta({
      description:
        'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
    })
    .exactOptional(),
  statusComment: z
    .string()
    .meta({
      description:
        'Comment for the status of the payment instrument.\n\nRequired if `statusReason` is **other**.',
    })
    .exactOptional(),
  statusReason: z
    .enum([
      'accountClosure',
      'damaged',
      'endOfLife',
      'expired',
      'lost',
      'other',
      'stolen',
      'suspectedFraud',
      'transactionRule',
    ])
    .meta({
      description:
        'The reason for updating the status of the payment instrument.\n\nPossible values: **lost**, **stolen**, **damaged**, **suspectedFraud**, **expired**, **endOfLife**, **accountClosure**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
    })
    .exactOptional(),
})

export type PaymentInstrumentUpdateRequestSchema = z.infer<
  typeof PaymentInstrumentUpdateRequestSchema
>

export const PinChangeRequestSchema = z.strictObject({
  encryptedKey: z
    .string()
    .meta({
      description:
        'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
    }),
  encryptedPinBlock: z
    .string()
    .meta({
      description:
        'The encrypted [PIN block](https://www.pcisecuritystandards.org/glossary/pin-block).',
    }),
  paymentInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
    }),
  token: z
    .string()
    .meta({ description: 'The 16-digit token that you used to generate the `encryptedPinBlock`.' }),
})

export type PinChangeRequestSchema = z.infer<typeof PinChangeRequestSchema>

export const PinChangeResponseSchema = z.strictObject({
  status: z
    .enum(['completed', 'pending', 'unavailable'])
    .meta({
      description:
        'The status of the request for PIN change.\n\nPossible values: **completed**, **pending**, **unavailable**.',
    }),
})

export type PinChangeResponseSchema = z.infer<typeof PinChangeResponseSchema>

export const ProcessingTypesRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(
      z.enum([
        'atmWithdraw',
        'balanceInquiry',
        'ecommerce',
        'moto',
        'pos',
        'recurring',
        'token',
        'unknown',
      ]),
    )
    .meta({
      description:
        'List of processing types.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **recurring**, **token**.\n\n',
    })
    .exactOptional(),
})

export type ProcessingTypesRestrictionSchema = z.infer<typeof ProcessingTypesRestrictionSchema>

export const PublicKeyResponseSchema = z.strictObject({
  publicKey: z
    .string()
    .meta({ description: 'The public key you need for encrypting a symmetric session key.' }),
  publicKeyExpiryDate: z.string().meta({ description: 'The expiry date of the public key.' }),
})

export type PublicKeyResponseSchema = z.infer<typeof PublicKeyResponseSchema>

export const RegisterSCAFinalResponseSchema = z.strictObject({
  success: z
    .boolean()
    .meta({ description: 'Specifies if the registration was initiated successfully.' })
    .exactOptional(),
})

export type RegisterSCAFinalResponseSchema = z.infer<typeof RegisterSCAFinalResponseSchema>

export const RegisterSCARequestSchema = z.strictObject({
  name: z
    .string()
    .meta({
      description:
        'The name of the SCA device that you are registering. You can use it to help your users identify the device.\n\nIf you do not specify a `name`, Adyen automatically generates one.',
    })
    .exactOptional(),
  paymentInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument for which you are registering the SCA device.',
    }),
  strongCustomerAuthentication: DelegatedAuthenticationDataSchema.meta({
    description: 'Contains information required to register the SCA device.',
  }),
})

export type RegisterSCARequestSchema = z.infer<typeof RegisterSCARequestSchema>

export const RegisterSCAResponseSchema = z.strictObject({
  id: z
    .string()
    .meta({ description: 'The unique identifier of the SCA device you are registering.' })
    .exactOptional(),
  paymentInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument for which you are registering the SCA device.',
    })
    .exactOptional(),
  sdkInput: z
    .string()
    .max(20000)
    .meta({
      description:
        'A string that you must pass to the authentication SDK to continue with the registration process.',
    })
    .exactOptional(),
  success: z
    .boolean()
    .meta({ description: 'Specifies if the registration was initiated successfully.' })
    .exactOptional(),
})

export type RegisterSCAResponseSchema = z.infer<typeof RegisterSCAResponseSchema>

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

export const RevealPinRequestSchema = z.strictObject({
  encryptedKey: z
    .string()
    .meta({
      description:
        'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
    }),
  paymentInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
    }),
})

export type RevealPinRequestSchema = z.infer<typeof RevealPinRequestSchema>

export const RevealPinResponseSchema = z.strictObject({
  encryptedPinBlock: z
    .string()
    .meta({
      description:
        'The encrypted [PIN block](https://www.pcisecuritystandards.org/glossary/pin-block).',
    }),
  token: z
    .string()
    .meta({ description: 'The 16-digit token that you need to extract the `encryptedPinBlock`.' }),
})

export type RevealPinResponseSchema = z.infer<typeof RevealPinResponseSchema>

export const RiskScoresSchema = z.strictObject({
  mastercard: z
    .int32()
    .meta({
      description:
        'Transaction risk score provided by Mastercard. Values provided by Mastercard range between 0 (lowest risk) to 998 (highest risk).',
    })
    .exactOptional(),
  visa: z
    .int32()
    .meta({
      description:
        'Transaction risk score provided by Visa. Values provided by Visa range between 01 (lowest risk) to 99 (highest risk).',
    })
    .exactOptional(),
})

export type RiskScoresSchema = z.infer<typeof RiskScoresSchema>

export const RiskScoresRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: RiskScoresSchema.exactOptional(),
})

export type RiskScoresRestrictionSchema = z.infer<typeof RiskScoresRestrictionSchema>

export const SameAmountRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z.boolean().exactOptional(),
})

export type SameAmountRestrictionSchema = z.infer<typeof SameAmountRestrictionSchema>

export const SameCounterpartyRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z.boolean().exactOptional(),
})

export type SameCounterpartyRestrictionSchema = z.infer<typeof SameCounterpartyRestrictionSchema>

export const SearchRegisteredDevicesResponseSchema = z.strictObject({
  data: z
    .array(DeviceSchema)
    .meta({
      description: 'Contains a list of registered SCA devices and their corresponding details.',
    })
    .exactOptional(),
  itemsTotal: z
    .int32()
    .meta({
      description: 'The total amount of registered SCA devices that match the query parameters.',
    })
    .exactOptional(),
  link: LinkSchema.meta({ description: 'Contains links to the list pages.' }).exactOptional(),
  pagesTotal: z.int32().meta({ description: 'The total amount of list pages.' }).exactOptional(),
})

export type SearchRegisteredDevicesResponseSchema = z.infer<
  typeof SearchRegisteredDevicesResponseSchema
>

export const SourceAccountTypesRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(z.enum(['balanceAccount', 'businessAccount']))
    .meta({ description: 'The list of source account types to be evaluated.' })
    .exactOptional(),
})

export type SourceAccountTypesRestrictionSchema = z.infer<
  typeof SourceAccountTypesRestrictionSchema
>

export const TimeOfDaySchema = z.strictObject({
  endTime: z
    .string()
    .meta({
      description:
        'The end time in a time-only ISO-8601 extended offset format. For example: **08:00:00+02:00**, **22:30:00-03:00**.\n\n',
    })
    .exactOptional(),
  startTime: z
    .string()
    .meta({
      description:
        'The start time in a time-only ISO-8601 extended offset format. For example: **08:00:00+02:00**, **22:30:00-03:00**.\n\n',
    })
    .exactOptional(),
})

export type TimeOfDaySchema = z.infer<typeof TimeOfDaySchema>

export const TimeOfDayRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: TimeOfDaySchema.exactOptional(),
})

export type TimeOfDayRestrictionSchema = z.infer<typeof TimeOfDayRestrictionSchema>

export const TokenRequestorsRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z.array(z.string()).exactOptional(),
})

export type TokenRequestorsRestrictionSchema = z.infer<typeof TokenRequestorsRestrictionSchema>

export const TotalAmountRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: AmountSchema.meta({ description: 'The amount value and currency.' }).exactOptional(),
})

export type TotalAmountRestrictionSchema = z.infer<typeof TotalAmountRestrictionSchema>

export const TransactionRuleEntityKeySchema = z.strictObject({
  entityReference: z
    .string()
    .meta({ description: 'The unique identifier of the resource.' })
    .exactOptional(),
  entityType: z
    .string()
    .meta({
      description:
        'The type of resource.\n\nPossible values: **balancePlatform**, **paymentInstrumentGroup**, **accountHolder**, **balanceAccount**, or **paymentInstrument**.',
    })
    .exactOptional(),
})

export type TransactionRuleEntityKeySchema = z.infer<typeof TransactionRuleEntityKeySchema>

export const TransactionRuleIntervalSchema = z.strictObject({
  dayOfMonth: z
    .int32()
    .meta({
      description:
        'The day of month, used when the `duration.unit` is **months**. If not provided, by default, this is set to **1**, the first day of the month.',
    })
    .exactOptional(),
  dayOfWeek: z
    .enum(['friday', 'monday', 'saturday', 'sunday', 'thursday', 'tuesday', 'wednesday'])
    .meta({
      description:
        'The day of week, used when the `duration.unit` is **weeks**. If not provided, by default, this is set to **monday**.\n\nPossible values: **sunday**, **monday**, **tuesday**, **wednesday**, **thursday**, **friday**.',
    })
    .exactOptional(),
  duration: DurationSchema.meta({
    description:
      'The duration, which you can specify in hours, days, weeks, or months. The maximum duration is 90 days or an equivalent in other units. Required when the `type` is **rolling** or **sliding**.',
  }).exactOptional(),
  timeOfDay: z
    .string()
    .meta({
      description:
        'The time of day, in **hh:mm:ss** format, used when the `duration.unit` is **hours**. If not provided, by default, this is set to **00:00:00**.',
    })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'The [time zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For example, **Europe/Amsterdam**. By default, this is set to **UTC**.',
    })
    .exactOptional(),
  type: z
    .enum(['daily', 'lifetime', 'monthly', 'perTransaction', 'rolling', 'sliding', 'weekly'])
    .meta({
      description:
        'The [type of interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) during which the rule conditions and limits apply, and how often counters are reset.\n\nPossible values:\n  * **perTransaction**: conditions are evaluated and the counters are reset for every transaction.\n * **daily**: the counters are reset daily at 00:00:00 CET.\n * **weekly**: the counters are reset every Monday at 00:00:00 CET. \n * **monthly**: the counters reset every first day of the month at 00:00:00 CET. \n * **lifetime**: conditions are applied to the lifetime of the payment instrument.\n * **rolling**: conditions are applied and the counters are reset based on a `duration`. If the reset date and time are not provided, Adyen applies the default reset time similar to fixed intervals. For example, if the duration is every two weeks, the counter resets every third Monday at 00:00:00 CET.\n * **sliding**: conditions are applied and the counters are reset based on the current time and a `duration` that you specify.',
    }),
})

export type TransactionRuleIntervalSchema = z.infer<typeof TransactionRuleIntervalSchema>

export const WalletProviderAccountScoreRestrictionSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z.int32().exactOptional(),
})

export type WalletProviderAccountScoreRestrictionSchema = z.infer<
  typeof WalletProviderAccountScoreRestrictionSchema
>

export const WalletProviderDeviceScoreSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z.int32().exactOptional(),
})

export type WalletProviderDeviceScoreSchema = z.infer<typeof WalletProviderDeviceScoreSchema>

export const WalletProviderDeviceTypeSchema = z.strictObject({
  operation: z.string().meta({ description: 'Defines how the condition must be evaluated.' }),
  value: z
    .array(
      z.enum([
        'CARD',
        'MOBILE_PHONE',
        'OTHER',
        'PC',
        'TABLET_OR_EREADER',
        'UNKNOWN',
        'WATCH_OR_WRISTBAND',
        'WEARABLE',
      ]),
    )
    .exactOptional(),
})

export type WalletProviderDeviceTypeSchema = z.infer<typeof WalletProviderDeviceTypeSchema>

export const TransactionRuleRestrictionsSchema = z.strictObject({
  activeNetworkTokens: ActiveNetworkTokensRestrictionSchema.meta({
    description:
      "The total number of tokens that a card can have across different kinds of digital wallets on the user's phones, watches, or other wearables.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.",
  }).exactOptional(),
  brandVariants: BrandVariantsRestrictionSchema.meta({
    description:
      'List of card brand variants and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  }).exactOptional(),
  counterpartyBank: CounterpartyBankRestrictionSchema.meta({
    description:
      'Contains a list of counterparty financial institutions and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  }).exactOptional(),
  counterpartyTypes: CounterpartyTypesRestrictionSchema.meta({
    description:
      'Contains a list of counterparty types and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **balanceAccount**\n- **bankAccount**\n- **card**\n- **transferInstrument**',
  }).exactOptional(),
  countries: CountriesRestrictionSchema.meta({
    description:
      'List of countries and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  }).exactOptional(),
  dayOfWeek: DayOfWeekRestrictionSchema.meta({
    description:
      'List of week days and the operation. Supported operations: **anyMatch**, **noneMatch**.',
  }).exactOptional(),
  differentCurrencies: DifferentCurrenciesRestrictionSchema.meta({
    description:
      'Compares the currency of the payment against the currency of the payment instrument, and specifies the operation.\n\nSupported operations: **equals**, **notEquals**.',
  }).exactOptional(),
  entryModes: EntryModesRestrictionSchema.meta({
    description:
      'List of point-of-sale entry modes and the operation..\n\nSupported operations: **anyMatch**, **noneMatch**.',
  }).exactOptional(),
  internationalTransaction: InternationalTransactionRestrictionSchema.meta({
    description:
      'Indicates whether transaction is an international transaction and specifies the operation.\n\nSupported operations: **equals**, **notEquals**.',
  }).exactOptional(),
  matchingTransactions: MatchingTransactionsRestrictionSchema.meta({
    description:
      'The number of transactions and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
  }).exactOptional(),
  matchingValues: MatchingValuesRestrictionSchema.meta({
    description:
      'Checks if a user has recently made multiple transfers with the specified values.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operation: **allMatch**.\n\nSupported value inputs:\n- **merchantId** and **acquirerId**\n- **amount** and **currency**\n- **merchantName**.',
  }).exactOptional(),
  mccs: MccsRestrictionSchema.meta({
    description:
      'List of merchant category codes (MCCs) and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  }).exactOptional(),
  merchantNames: MerchantNamesRestrictionSchema.meta({
    description:
      'List of names that will be compared to the merchant name according to the matching type.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  }).exactOptional(),
  merchants: MerchantsRestrictionSchema.meta({
    description:
      'List of merchant ID and acquirer ID pairs, and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  }).exactOptional(),
  processingTypes: ProcessingTypesRestrictionSchema.meta({
    description:
      'List of processing types and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  }).exactOptional(),
  riskScores: RiskScoresRestrictionSchema.meta({
    description:
      'Risk scores provided by specific sources. The same operation applies to all scores.\n\nCurrent sources available: **visa**, **mastercard**\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
  }).exactOptional(),
  sameAmountRestriction: SameAmountRestrictionSchema.meta({
    description:
      'Checks if a user has recently sent the same amount of funds in multiple transfers.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operation: **equals**.',
  }).exactOptional(),
  sameCounterpartyRestriction: SameCounterpartyRestrictionSchema.meta({
    description:
      'Checks if a user has recently made multiple transfers to the same counterparty.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operations: **equals**.',
  }).exactOptional(),
  sourceAccountTypes: SourceAccountTypesRestrictionSchema.meta({
    description:
      'Contains a list of source account types and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **balanceAccount**\n- **businessAccount**.',
  }).exactOptional(),
  timeOfDay: TimeOfDayRestrictionSchema.meta({
    description:
      'A start and end time in a time-only ISO-8601 extended offset format. Supported operations: **equals**, **notEquals**.',
  }).exactOptional(),
  tokenRequestors: TokenRequestorsRestrictionSchema.meta({
    description:
      'List of token requestor IDs and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  }).exactOptional(),
  totalAmount: TotalAmountRestrictionSchema.meta({
    description:
      'The total amount and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
  }).exactOptional(),
  walletProviderAccountScore: WalletProviderAccountScoreRestrictionSchema.meta({
    description:
      'Checks the wallet account score.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
  }).exactOptional(),
  walletProviderDeviceScore: WalletProviderDeviceScoreSchema.meta({
    description:
      'Wallet Provider Device Score and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
  }).exactOptional(),
  walletProviderDeviceType: WalletProviderDeviceTypeSchema.meta({
    description:
      'Wallet Provider Device Type and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **MOBILE_PHONE**\n- **TABLET_OR_EREADER**\n- **WATCH_OR_WRISTBAND**\n- **WEARABLE**\n\n- **CARD**\n- **PC**\n- **OTHER**\n- **UNKNOWN**\n',
  }).exactOptional(),
})

export type TransactionRuleRestrictionsSchema = z.infer<typeof TransactionRuleRestrictionsSchema>

export const TransactionRuleSchema = z.strictObject({
  aggregationLevel: z
    .string()
    .meta({
      description:
        'The level at which data must be accumulated, used in rules with `type` **velocity** or **maxUsage**. The level must be the [same or lower in hierarchy](https://docs.adyen.com/issuing/transaction-rules#accumulate-data) than the `entityKey`.\n\nIf not provided, by default, the rule will accumulate data at the **paymentInstrument** level.\n\nPossible values: **paymentInstrument**, **paymentInstrumentGroup**, **balanceAccount**, **accountHolder**, **balancePlatform**.',
    })
    .exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the transaction rule.' }),
  endDate: z
    .string()
    .meta({
      description:
        'The date when the rule will stop being evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided, the rule will be evaluated until the rule status is set to **inactive**.',
    })
    .exactOptional(),
  entityKey: TransactionRuleEntityKeySchema.meta({
    description: 'The type and unique identifier of the resource to which the rule applies.',
  }),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the transaction rule.' })
    .exactOptional(),
  interval: TransactionRuleIntervalSchema.meta({
    description:
      'The [time interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) when the rule conditions apply.',
  }),
  outcomeType: z
    .enum(['enforceSCA', 'hardBlock', 'scoreBased', 'timedBlock'])
    .meta({
      description:
        'The [outcome](https://docs.adyen.com/issuing/transaction-rules#outcome) that will be applied when a transaction meets the conditions of the rule.\n\nPossible values:\n* **hardBlock** (default): the transaction is declined.\n* **scoreBased**: the transaction is assigned the `score` you specified. Adyen calculates the total score and if it exceeds 100, the transaction is declined. This value is not allowed when `requestType` is **bankTransfer**.\n\n* **enforceSCA**: your user is prompted to verify their identity using [3D Secure authentication](https://docs.adyen.com/issuing/3d-secure/). If the authentication fails or times out, the transaction is declined. This value is only allowed when `requestType` is **authentication**.',
    })
    .exactOptional(),
  overridesRule: z
    .string()
    .meta({
      description:
        'The `id` of the transaction rule you want to override or skip for the specified `entityKey`.',
    })
    .exactOptional(),
  purpose: z
    .enum(['compliance', 'fraud', 'internalPolicy', 'policy', 'system'])
    .meta({
      description:
        "Specifies the reason for creating the rule.\n\nPossible values:\n* **fraud**: the rule is created to regulate fraudulent activity.\n* **policy**: the rule is created to ensure that the transaction adheres to your business' policies. For example, if your business has policies about the Merchant Category Codes (MCCs) allowed on a transaction, you can create a rule to block transactions that have specific MCCs.",
    })
    .exactOptional(),
  reference: z.string().max(150).meta({ description: 'Your reference for the transaction rule.' }),
  requestType: z
    .enum(['authentication', 'authorization', 'bankTransfer', 'tokenization'])
    .meta({
      description:
        'Indicates the type of request to which the rule applies. If not provided, by default, this is set to **authorization**.\n\nPossible values: **authorization**, **authentication**, **tokenization**, **bankTransfer**.',
    })
    .exactOptional(),
  ruleRestrictions: TransactionRuleRestrictionsSchema.meta({
    description:
      'Contains one or more objects that define the [rule conditions](https://docs.adyen.com/issuing/transaction-rules#conditions). Each object must have a value and an operation which determines how the values must be evaluated.\n\nFor example, a `countries` object can have a list of country codes **["US", "CA"]** in the `value` field and **anyMatch** in the `operation` field.',
  }),
  score: z
    .int32()
    .meta({
      description:
        'A positive or negative score applied to the transaction if it meets the conditions of the rule. Required when `outcomeType` is **scoreBased**.  The value must be between **-100** and **100**.',
    })
    .exactOptional(),
  startDate: z
    .string()
    .meta({
      description:
        'The date when the rule will start to be evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided when creating a transaction rule, the `startDate` is set to the date when the rule status is set to **active**. \n\n',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description:
        'The status of the transaction rule. If you provide a `startDate` in the request, the rule is automatically created \nwith an **active** status. \n\nPossible values: **active**, **inactive**.',
    })
    .exactOptional(),
  type: z
    .enum(['allowList', 'blockList', 'bypass', 'maxUsage', 'velocity'])
    .meta({
      description:
        'The [type of rule](https://docs.adyen.com/issuing/transaction-rules#rule-types), which defines if a rule blocks transactions based on individual characteristics or accumulates data.\n\nPossible values:\n * **blockList**: decline a transaction when the conditions are met.\n * **maxUsage**: add the amount or number of transactions for the lifetime of a payment instrument, and then decline a transaction when the specified limits are met.\n * **velocity**: add the amount or number of transactions based on a specified time interval, and then decline a transaction when the specified limits are met.\n * **bypass**: bypass or skip a rule for the specified `entityKey`. Transactions processed to that entity are no longer evaluated by the bypassed rule.  You must provide the `id` of the rule to bypass in `overridesRule` and leave the `ruleRestrictions` object empty.\n',
    }),
})

export type TransactionRuleSchema = z.infer<typeof TransactionRuleSchema>

export const TransactionRuleInfoSchema = z.strictObject({
  aggregationLevel: z
    .string()
    .meta({
      description:
        'The level at which data must be accumulated, used in rules with `type` **velocity** or **maxUsage**. The level must be the [same or lower in hierarchy](https://docs.adyen.com/issuing/transaction-rules#accumulate-data) than the `entityKey`.\n\nIf not provided, by default, the rule will accumulate data at the **paymentInstrument** level.\n\nPossible values: **paymentInstrument**, **paymentInstrumentGroup**, **balanceAccount**, **accountHolder**, **balancePlatform**.',
    })
    .exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the transaction rule.' }),
  endDate: z
    .string()
    .meta({
      description:
        'The date when the rule will stop being evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided, the rule will be evaluated until the rule status is set to **inactive**.',
    })
    .exactOptional(),
  entityKey: TransactionRuleEntityKeySchema.meta({
    description: 'The type and unique identifier of the resource to which the rule applies.',
  }),
  interval: TransactionRuleIntervalSchema.meta({
    description:
      'The [time interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) when the rule conditions apply.',
  }),
  outcomeType: z
    .enum(['enforceSCA', 'hardBlock', 'scoreBased', 'timedBlock'])
    .meta({
      description:
        'The [outcome](https://docs.adyen.com/issuing/transaction-rules#outcome) that will be applied when a transaction meets the conditions of the rule.\n\nPossible values:\n* **hardBlock** (default): the transaction is declined.\n* **scoreBased**: the transaction is assigned the `score` you specified. Adyen calculates the total score and if it exceeds 100, the transaction is declined. This value is not allowed when `requestType` is **bankTransfer**.\n\n* **enforceSCA**: your user is prompted to verify their identity using [3D Secure authentication](https://docs.adyen.com/issuing/3d-secure/). If the authentication fails or times out, the transaction is declined. This value is only allowed when `requestType` is **authentication**.',
    })
    .exactOptional(),
  overridesRule: z
    .string()
    .meta({
      description:
        'The `id` of the transaction rule you want to override or skip for the specified `entityKey`.',
    })
    .exactOptional(),
  purpose: z
    .enum(['compliance', 'fraud', 'internalPolicy', 'policy', 'system'])
    .meta({
      description:
        "Specifies the reason for creating the rule.\n\nPossible values:\n* **fraud**: the rule is created to regulate fraudulent activity.\n* **policy**: the rule is created to ensure that the transaction adheres to your business' policies. For example, if your business has policies about the Merchant Category Codes (MCCs) allowed on a transaction, you can create a rule to block transactions that have specific MCCs.",
    })
    .exactOptional(),
  reference: z.string().max(150).meta({ description: 'Your reference for the transaction rule.' }),
  requestType: z
    .enum(['authentication', 'authorization', 'bankTransfer', 'tokenization'])
    .meta({
      description:
        'Indicates the type of request to which the rule applies. If not provided, by default, this is set to **authorization**.\n\nPossible values: **authorization**, **authentication**, **tokenization**, **bankTransfer**.',
    })
    .exactOptional(),
  ruleRestrictions: TransactionRuleRestrictionsSchema.meta({
    description:
      'Contains one or more objects that define the [rule conditions](https://docs.adyen.com/issuing/transaction-rules#conditions). Each object must have a value and an operation which determines how the values must be evaluated.\n\nFor example, a `countries` object can have a list of country codes **["US", "CA"]** in the `value` field and **anyMatch** in the `operation` field.',
  }),
  score: z
    .int32()
    .meta({
      description:
        'A positive or negative score applied to the transaction if it meets the conditions of the rule. Required when `outcomeType` is **scoreBased**.  The value must be between **-100** and **100**.',
    })
    .exactOptional(),
  startDate: z
    .string()
    .meta({
      description:
        'The date when the rule will start to be evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided when creating a transaction rule, the `startDate` is set to the date when the rule status is set to **active**. \n\n',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description:
        'The status of the transaction rule. If you provide a `startDate` in the request, the rule is automatically created \nwith an **active** status. \n\nPossible values: **active**, **inactive**.',
    })
    .exactOptional(),
  type: z
    .enum(['allowList', 'blockList', 'bypass', 'maxUsage', 'velocity'])
    .meta({
      description:
        'The [type of rule](https://docs.adyen.com/issuing/transaction-rules#rule-types), which defines if a rule blocks transactions based on individual characteristics or accumulates data.\n\nPossible values:\n * **blockList**: decline a transaction when the conditions are met.\n * **maxUsage**: add the amount or number of transactions for the lifetime of a payment instrument, and then decline a transaction when the specified limits are met.\n * **velocity**: add the amount or number of transactions based on a specified time interval, and then decline a transaction when the specified limits are met.\n * **bypass**: bypass or skip a rule for the specified `entityKey`. Transactions processed to that entity are no longer evaluated by the bypassed rule.  You must provide the `id` of the rule to bypass in `overridesRule` and leave the `ruleRestrictions` object empty.\n',
    }),
})

export type TransactionRuleInfoSchema = z.infer<typeof TransactionRuleInfoSchema>

export const TransactionRuleResponseSchema = z.strictObject({
  transactionRule: TransactionRuleSchema.meta({
    description: 'The transaction rule.',
  }).exactOptional(),
})

export type TransactionRuleResponseSchema = z.infer<typeof TransactionRuleResponseSchema>

export const TransactionRulesResponseSchema = z.strictObject({
  transactionRules: z
    .array(TransactionRuleSchema)
    .meta({ description: 'List of transaction rules.' })
    .exactOptional(),
})

export type TransactionRulesResponseSchema = z.infer<typeof TransactionRulesResponseSchema>

export const USInstantPayoutAddressRequirementSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description:
        'Specifies that you must provide complete street addresses for the party and counterParty for transactions greater than USD 3000.',
    })
    .exactOptional(),
  type: z
    .literal('usInstantPayoutAddressRequirement')
    .default('usInstantPayoutAddressRequirement')
    .meta({ description: '**usInstantPayoutAddressRequirement**' }),
})

export type USInstantPayoutAddressRequirementSchema = z.infer<
  typeof USInstantPayoutAddressRequirementSchema
>

export const USInternationalAchAddressRequirementSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description:
        'Specifies that you must provide a complete street address for International ACH (IAT) transactions.',
    })
    .exactOptional(),
  type: z
    .literal('usInternationalAchAddressRequirement')
    .default('usInternationalAchAddressRequirement')
    .meta({ description: '**usInternationalAchAddressRequirement**' }),
})

export type USInternationalAchAddressRequirementSchema = z.infer<
  typeof USInternationalAchAddressRequirementSchema
>

export const USInternationalAchPriorityRequirementSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description:
        'Specifies that transactions deemed to be International ACH (IAT) per OFAC/NACHA rules cannot have fast priority.',
    })
    .exactOptional(),
  type: z
    .literal('usInternationalAchPriorityRequirement')
    .default('usInternationalAchPriorityRequirement')
    .meta({ description: '**usInternationalAchPriorityRequirement**' }),
})

export type USInternationalAchPriorityRequirementSchema = z.infer<
  typeof USInternationalAchPriorityRequirementSchema
>

export const TransferRouteSchema = z.strictObject({
  category: z
    .enum([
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
    ])
    .meta({
      description:
        ' The type of transfer.\n\n Possible values:\n\n  - **bank**: Transfer to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id) or a bank account.\n',
    })
    .exactOptional(),
  country: z
    .string()
    .meta({
      description:
        'The two-character ISO-3166-1 alpha-2 country code of the counterparty. For example, **US** or **NL**.',
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'The three-character ISO currency code of transfer. For example, **USD** or **EUR**.',
    })
    .exactOptional(),
  priority: z
    .enum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])
    .meta({
      description:
        'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Possible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
    })
    .exactOptional(),
  requirements: z
    .array(
      z.xor([
        z.intersection(
          AdditionalBankIdentificationRequirementSchema,
          z.object({ type: z.literal('additionalBankIdentificationRequirement') }),
        ),
        z.intersection(
          AddressRequirementSchema,
          z.object({ type: z.literal('addressRequirement') }),
        ),
        z.intersection(
          AmountMinMaxRequirementSchema,
          z.object({ type: z.literal('amountMinMaxRequirement') }),
        ),
        z.intersection(
          AmountNonZeroDecimalsRequirementSchema,
          z.object({ type: z.literal('amountNonZeroDecimalsRequirement') }),
        ),
        z.intersection(
          BankAccountIdentificationTypeRequirementSchema,
          z.object({ type: z.literal('bankAccountIdentificationTypeRequirement') }),
        ),
        z.intersection(
          IbanAccountIdentificationRequirementSchema,
          z.object({ type: z.literal('ibanAccountIdentificationRequirement') }),
        ),
        z.intersection(
          PaymentInstrumentRequirementSchema,
          z.object({ type: z.literal('paymentInstrumentRequirement') }),
        ),
        z.intersection(
          USInstantPayoutAddressRequirementSchema,
          z.object({ type: z.literal('usInstantPayoutAddressRequirement') }),
        ),
        z.intersection(
          USInternationalAchAddressRequirementSchema,
          z.object({ type: z.literal('usInternationalAchAddressRequirement') }),
        ),
        z.intersection(
          USInternationalAchPriorityRequirementSchema,
          z.object({ type: z.literal('usInternationalAchPriorityRequirement') }),
        ),
      ]),
    )
    .meta({
      description:
        'A set of rules defined by clearing houses and banking partners. Your transfer request must adhere to these rules to ensure successful initiation of transfer. Based on the priority, one or more requirements may be returned. Each requirement is defined with a `type` and `description`.',
    })
    .exactOptional(),
})

export type TransferRouteSchema = z.infer<typeof TransferRouteSchema>

export const TransferRouteRequestSchema = z.strictObject({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).\nRequired if `counterparty` is **transferInstrumentId**.',
    })
    .exactOptional(),
  balancePlatform: z
    .string()
    .meta({
      description:
        'The unique identifier assigned to the balance platform associated with the account holder.',
    }),
  category: z
    .literal('bank')
    .meta({
      description:
        ' The type of transfer. Possible values:\n\n  - **bank**: Transfer to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id) or a bank account.\n',
    }),
  counterparty: CounterpartySchema.meta({
    description: 'The recipient of the funds transfer. A bank account or a transfer instrument.',
  }).exactOptional(),
  country: z
    .string()
    .meta({
      description:
        'The two-character ISO-3166-1 alpha-2 country code of the counterparty. For example, **US** or **NL**.\n > Either `counterparty` or `country` field must be provided in a transfer route request.',
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'The three-character ISO currency code of transfer. For example, **USD** or **EUR**.',
    }),
  priorities: z
    .array(z.enum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']))
    .meta({
      description:
        'The list of priorities for the bank transfer. Priorities set the speed at which the transfer is sent and the fees that you have to pay. Multiple values can be provided.\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
    })
    .exactOptional(),
})

export type TransferRouteRequestSchema = z.infer<typeof TransferRouteRequestSchema>

export const TransferRouteResponseSchema = z.strictObject({
  transferRoutes: z
    .array(TransferRouteSchema)
    .meta({
      description:
        'List of available priorities for a transfer, along with requirements. Use this information to initiate a transfer.',
    })
    .exactOptional(),
})

export type TransferRouteResponseSchema = z.infer<typeof TransferRouteResponseSchema>

export const UpdateNetworkTokenRequestSchema = z.strictObject({
  status: z
    .enum(['active', 'suspended', 'closed'])
    .meta({
      description:
        'The new status of the network token. Possible values: **active**, **suspended**, **closed**. The **closed** status is final and cannot be changed.',
    })
    .exactOptional(),
})

export type UpdateNetworkTokenRequestSchema = z.infer<typeof UpdateNetworkTokenRequestSchema>

export const UpdatePaymentInstrumentSchema = z.strictObject({
  additionalBankAccountIdentifications: z
    .array(
      z.xor([
        z.intersection(IbanAccountIdentificationSchema, z.object({ type: z.literal('iban') })),
      ]),
    )
    .meta({
      description:
        'Contains optional, additional business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
      deprecated: true,
    })
    .exactOptional(),
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    }),
  bankAccount: BankAccountDetailsSchema.meta({
    description:
      'Contains the business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
  }).exactOptional(),
  card: CardSchema.meta({
    description:
      'Contains information about the card payment instrument. Returned when you create a payment instrument with `type` **card**.',
  }).exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the payment instrument, maximum 300 characters.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the payment instrument.' }),
  issuingCountryCode: z
    .string()
    .meta({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    }),
  paymentInstrumentGroupId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
    })
    .exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({ description: 'Your reference for the payment instrument, maximum 150 characters.' })
    .exactOptional(),
  replacedById: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument that replaced this payment instrument.',
    })
    .exactOptional(),
  replacementOfId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payment instrument that is replaced by this payment instrument.',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'closed', 'inactive', 'suspended'])
    .meta({
      description:
        'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
    })
    .exactOptional(),
  statusComment: z
    .string()
    .meta({
      description:
        'Comment for the status of the payment instrument.\n\nRequired if `statusReason` is **other**.',
    })
    .exactOptional(),
  statusReason: z
    .enum([
      'accountClosure',
      'damaged',
      'endOfLife',
      'expired',
      'lost',
      'other',
      'stolen',
      'suspectedFraud',
      'transactionRule',
    ])
    .meta({
      description:
        'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
    })
    .exactOptional(),
  type: z
    .enum(['bankAccount', 'card'])
    .meta({
      description: 'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
    }),
})

export type UpdatePaymentInstrumentSchema = z.infer<typeof UpdatePaymentInstrumentSchema>

export const UpdateSweepConfigurationV2Schema = z.strictObject({
  category: z
    .enum(['bank', 'internal', 'platformPayment'])
    .meta({
      description:
        'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
    })
    .exactOptional(),
  counterparty: SweepCounterpartySchema.meta({
    description:
      'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
  }).exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the sweep.', readOnly: true })
    .exactOptional(),
  priorities: z
    .array(z.enum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']))
    .meta({
      description:
        'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
    })
    .exactOptional(),
  reason: z
    .enum([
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
    ])
    .meta({ description: 'The reason for disabling the sweep.', readOnly: true })
    .exactOptional(),
  reasonDetail: z
    .string()
    .meta({ description: 'The human readable reason for disabling the sweep.', readOnly: true })
    .exactOptional(),
  reference: z
    .string()
    .max(80)
    .meta({ description: 'Your reference for the sweep configuration.' })
    .exactOptional(),
  referenceForBeneficiary: z
    .string()
    .max(80)
    .meta({
      description:
        'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
    })
    .exactOptional(),
  schedule: SweepScheduleSchema.meta({
    description:
      'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
  }).exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description:
        'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
    })
    .exactOptional(),
  sweepAmount: AmountSchema.meta({
    description:
      'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
  }).exactOptional(),
  targetAmount: AmountSchema.meta({
    description:
      'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
  }).exactOptional(),
  triggerAmount: AmountSchema.meta({
    description:
      'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
  }).exactOptional(),
  type: z
    .enum(['pull', 'push'])
    .default('push')
    .meta({
      description:
        'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
    })
    .exactOptional(),
})

export type UpdateSweepConfigurationV2Schema = z.infer<typeof UpdateSweepConfigurationV2Schema>

export const AmountDTOSchema = z.object({
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
})

export type AmountDTOSchema = z.infer<typeof AmountDTOSchema>

export const AmountUpdateSchema = z.object({
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    })
    .exactOptional(),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    })
    .exactOptional(),
})

export type AmountUpdateSchema = z.infer<typeof AmountUpdateSchema>

export const ScaEntityTypeSchema = z.enum(['accountHolder', 'legalEntity', 'paymentInstrument'])

export type ScaEntityTypeSchema = z.infer<typeof ScaEntityTypeSchema>

export const AssociationStatusSchema = z.enum(['pendingApproval', 'active'])

export type AssociationStatusSchema = z.infer<typeof AssociationStatusSchema>

export const ApproveAssociationRequestSchema = z.object({
  entityId: z
    .string()
    .min(1)
    .max(100)
    .meta({ description: 'The unique identifier of the entity.' }),
  entityType: ScaEntityTypeSchema.meta({
    description:
      'The type of the entity. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    examples: ['accountHolder'],
  }),
  scaDeviceIds: z
    .array(z.string().length(30))
    .min(0)
    .max(5)
    .meta({ description: 'List of device ids associated to the entity that will be approved.' }),
  status: AssociationStatusSchema.meta({
    description:
      'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
    examples: ['active'],
  }),
})

export type ApproveAssociationRequestSchema = z.infer<typeof ApproveAssociationRequestSchema>

export const AssociationSchema = z.object({
  entityId: z
    .string()
    .min(1)
    .max(100)
    .meta({ description: 'The unique identifier of the entity.' }),
  entityType: ScaEntityTypeSchema.meta({
    description:
      'The type of entity you are associating the device with. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    examples: ['accountHolder'],
  }),
  scaDeviceId: z
    .string()
    .length(30)
    .meta({
      description: 'The unique identifier for the SCA device.',
      examples: ['BSDR11111111111A1AAA1AAAAA1AA1'],
    }),
  status: AssociationStatusSchema.meta({
    description:
      'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
    examples: ['pendingApproval'],
  }),
})

export type AssociationSchema = z.infer<typeof AssociationSchema>

export const ApproveAssociationResponseSchema = z.object({
  scaAssociations: z
    .array(AssociationSchema)
    .min(1)
    .meta({ description: 'The list of associations.' }),
})

export type ApproveAssociationResponseSchema = z.infer<typeof ApproveAssociationResponseSchema>

export const ApproveTransferLimitRequestSchema = z.object({
  transferLimitIds: z
    .array(z.string())
    .min(1)
    .max(2147483647)
    .meta({
      description:
        'A list that includes the `transferLimitId` of all the pending transfer limits you want to approve.',
    }),
})

export type ApproveTransferLimitRequestSchema = z.infer<typeof ApproveTransferLimitRequestSchema>

export const ScaDeviceTypeSchema = z.enum(['browser', 'ios', 'android'])

export type ScaDeviceTypeSchema = z.infer<typeof ScaDeviceTypeSchema>

export const AssociationListingSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the association was created.' }),
  entityId: z
    .string()
    .min(1)
    .max(100)
    .meta({ description: 'The unique identifier of the entity.' }),
  entityType: ScaEntityTypeSchema.meta({
    description:
      'The type of the entity. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    examples: ['accountHolder'],
  }),
  scaDeviceId: z
    .string()
    .length(30)
    .meta({
      description: 'The unique identifier of the SCA device.',
      examples: ['BSDR11111111111A1AAA1AAAAA1AA1'],
    }),
  scaDeviceName: z
    .string()
    .min(0)
    .max(64)
    .meta({ description: 'The human-readable name for the SCA device that was registered.' })
    .exactOptional(),
  scaDeviceType: ScaDeviceTypeSchema.meta({
    description: 'The type of the device.',
    examples: ['browser'],
  }),
  status: AssociationStatusSchema.meta({
    description:
      'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
    examples: ['pendingApproval'],
  }),
})

export type AssociationListingSchema = z.infer<typeof AssociationListingSchema>

export const AuthorisedCardUsersSchema = z.object({
  legalEntityIds: z
    .array(z.string())
    .meta({
      description:
        'The legal entity IDs of the authorized card users linked to the specified payment instrument.',
    })
    .exactOptional(),
})

export type AuthorisedCardUsersSchema = z.infer<typeof AuthorisedCardUsersSchema>

export const ScheduledPayoutFrequencySchema = z.string()

export type ScheduledPayoutFrequencySchema = z.infer<typeof ScheduledPayoutFrequencySchema>

export const BalanceAccountConfigurationSchema = z.object({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the balance account to which you apply the payout schedule.',
    }),
  balancePlatformPayoutScheduleId: z
    .string()
    .meta({
      description:
        'The unique identifier of the balance platform payout schedule that is applied to the balance account.',
    }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the payout schedule was created.' }),
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: 'Specifies whether the payout schedule is active.' })
    .exactOptional(),
  frequency: ScheduledPayoutFrequencySchema.meta({
    description:
      'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
  }).exactOptional(),
  frequencyValue: z
    .int32()
    .meta({
      description:
        'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated  on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the payout schedule for the balance account.' })
    .exactOptional(),
  maxPayoutAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    })
    .exactOptional(),
  minPayoutAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    })
    .exactOptional(),
  reference: z
    .string()
    .meta({
      description:
        'Your reference for the payout schedule. This reference does not appear on statements of payouts initiated by the payout schedule.',
    })
    .exactOptional(),
  referenceForBeneficiary: z
    .string()
    .meta({
      description:
        'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the payout and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  retainedAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
    })
    .exactOptional(),
  salesDayClosingTime: z
    .string()
    .meta({
      description:
        'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
      deprecated: true,
    })
    .exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the transfer instrument to which the funds are paid out.',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the payout schedule was updated.' })
    .exactOptional(),
})

export type BalanceAccountConfigurationSchema = z.infer<typeof BalanceAccountConfigurationSchema>

export const BalanceAccountConfigurationRequestSchema = z.object({
  balancePlatformPayoutScheduleId: z
    .string()
    .meta({
      description:
        'The unique identifier of the payout schedule that is applied to the balance account.',
    }),
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Specifies whether the payout schedule is enabled immediately after it is created.',
    })
    .exactOptional(),
  frequency: z
    .enum(['daily', 'weekly', 'weekdays', 'monthly'])
    .meta({
      description:
        'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  frequencyValue: z
    .int32()
    .meta({
      description:
        'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  maxPayoutAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    })
    .exactOptional(),
  minPayoutAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    })
    .exactOptional(),
  reference: z
    .string()
    .meta({ description: 'The merchant reference that will be shown only in the schedule.' })
    .exactOptional(),
  referenceForBeneficiary: z
    .string()
    .meta({
      description:
        'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  retainedAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
    })
    .exactOptional(),
  salesDayClosingTime: z
    .string()
    .meta({
      description:
        'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
      deprecated: true,
    })
    .exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the transfer instrument to which the funds are paid out.',
    }),
})

export type BalanceAccountConfigurationRequestSchema = z.infer<
  typeof BalanceAccountConfigurationRequestSchema
>

export const BalanceAccountConfigurationUpdateSchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({
      description:
        'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Specifies whether the payout schedule is enabled immediately after it is created.',
    })
    .exactOptional(),
  frequency: z
    .enum(['daily', 'weekly', 'weekdays', 'monthly'])
    .meta({
      description:
        'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  frequencyValue: z
    .int32()
    .nullable()
    .meta({
      description:
        'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  maxPayoutAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    })
    .exactOptional(),
  minPayoutAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    })
    .exactOptional(),
  reference: z
    .string()
    .nullable()
    .meta({ description: 'The merchant reference that will be shown only in the schedule.' })
    .exactOptional(),
  referenceForBeneficiary: z
    .string()
    .nullable()
    .meta({
      description:
        'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
    })
    .exactOptional(),
  retainedAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
    })
    .exactOptional(),
  salesDayClosingTime: z
    .string()
    .meta({
      description:
        'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
      deprecated: true,
    })
    .exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the transfer instrument to which the funds are paid out.',
    })
    .exactOptional(),
})

export type BalanceAccountConfigurationUpdateSchema = z.infer<
  typeof BalanceAccountConfigurationUpdateSchema
>

export const BalanceAccountConfigurationsSchema = z.object({
  balanceAccountPayoutSchedules: z
    .array(BalanceAccountConfigurationSchema)
    .meta({ description: 'Contains a list of the Balance Account payout schedules.' }),
  link: LinkSchema.meta({
    description: 'Contains links to the next and previous page whenever applicable.',
  }),
})

export type BalanceAccountConfigurationsSchema = z.infer<typeof BalanceAccountConfigurationsSchema>

export const BalancePlatformConfigurationSchema = z.object({
  automaticApplication: z
    .boolean()
    .meta({
      description:
        'Specifies whether this payout schedule is automatically applied to new balance accounts.',
    })
    .exactOptional(),
  balancePlatformId: z
    .string()
    .meta({ description: 'The balance platform to which the payout schedule applies.' }),
  countryCode: z
    .string()
    .meta({
      description:
        'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of the country to which the payout schedule applies.',
    })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the payout schedule was created.' }),
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for the payout schedule.',
    })
    .exactOptional(),
  defaultDescription: z
    .string()
    .meta({ description: 'The default description for payouts initiated by this payout schedule.' })
    .exactOptional(),
  defaultFrequency: ScheduledPayoutFrequencySchema.meta({
    description: 'The default frequency of payouts initiated by this payout schedule.',
  }).exactOptional(),
  defaultFrequencyValue: z
    .int32()
    .meta({
      description:
        'The default value for date of the month or day of the week when payouts are initiated. Allowed only if `defaultFrequency` is **monthly** or **weekly**.\n\nPossible values if `defaultFrequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated  on the last day of that month.\n\nPossible values if `defaultFrequency` is **weekly**: **[1 - 5]**.',
    })
    .exactOptional(),
  defaultReference: z
    .string()
    .meta({
      description:
        'Your internal default reference for the payout schedule.When the payout schedule is applied to a balance account, this reference is also used for that payout schedule.',
    })
    .exactOptional(),
  defaultReferenceForBeneficiary: z
    .string()
    .meta({
      description:
        'The default reference for beneficiary for payouts initiated by this payout schedule.',
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Specifies whether the payout schedule is enabled immediately after it is created.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the payout schedule for your balance platform.',
    })
    .exactOptional(),
  maxPayoutAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**, which means that there is no maximum limit.',
    })
    .exactOptional(),
  minPayoutAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**.',
    })
    .exactOptional(),
  payoutScheduleDescription: z
    .string()
    .meta({
      description:
        "The type of payout schedule. This type indicates how fast funds are paid out to your user.\n\nPossible values:\n- **Standard**: The funds arrive in your user's transfer instrument two days after the funds are settled.\n- **Accelerated**: The funds arrive to your user's transfer instrument the day after the funds are settled.",
    }),
  retainedAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The amount of funds that must remain available in a balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
    })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the payout schedule was updated.' })
    .exactOptional(),
  userSettlementDelay: z
    .int32()
    .meta({
      description:
        'The default [settlement delay](https://docs.adyen.com/platforms/settle-funds/#settlement-delay) for this payout schedule.',
    }),
  userSettlementTime: z
    .string()
    .meta({
      description:
        "The time when the payout funds are settled in your user's transfer instrument. For example, 11:30:00.",
    }),
  userSettlementTimeZone: z
    .string()
    .meta({ description: 'The timezone of the `userSettlementTime`.' }),
})

export type BalancePlatformConfigurationSchema = z.infer<typeof BalancePlatformConfigurationSchema>

export const BalancePlatformConfigurationsSchema = z.object({
  balancePlatformPayoutSchedules: z
    .array(BalancePlatformConfigurationSchema)
    .meta({
      description: 'Contains a list of the payout schedules configured in your balance platform.',
    }),
})

export type BalancePlatformConfigurationsSchema = z.infer<
  typeof BalancePlatformConfigurationsSchema
>

export const SettingStatusSchema = z.string()

export type SettingStatusSchema = z.infer<typeof SettingStatusSchema>

export const TargetSchema = z.object({
  id: z
    .string()
    .min(1)
    .meta({
      description:
        "The unique identifier of the `target.type`. This can be the ID of your:\n\n* balance platform\n* account holder\n* account holder's balance account",
    }),
  type: z
    .enum(['balanceAccount', 'accountHolder', 'balancePlatform'])
    .meta({
      description:
        'The resource for which you want to receive notifications. Possible values:\n\n* **balancePlatform**: receive notifications about balance changes in your entire balance platform.\n\n* **accountHolder**: receive notifications about balance changes of a specific user.\n\n* **balanceAccount**: receive notifications about balance changes in a specific balance account.',
    }),
})

export type TargetSchema = z.infer<typeof TargetSchema>

export const SettingTypeSchema = z.literal('balance')

export type SettingTypeSchema = z.infer<typeof SettingTypeSchema>

export const WebhookSettingSchema = z.object({
  currency: z
    .string()
    .min(1)
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    }),
  id: z.string().meta({ description: 'The unique identifier of the webhook setting.' }),
  status: SettingStatusSchema.meta({
    description:
      'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
  }),
  target: TargetSchema.meta({
    description: 'The resource about whose balance change you want to get notified.',
  }),
  type: SettingTypeSchema.meta({ description: 'The type of the webhook setting.' }),
})

export type WebhookSettingSchema = z.infer<typeof WebhookSettingSchema>

export const ConditionSchema = z.object({
  balanceType: z
    .enum(['balance', 'available', 'pending', 'reserved'])
    .meta({
      description:
        'Define the type of balance about which you want to get notified. Possible values:\n\n* **available**: the balance available for use.\n\n* **balance**: the sum of transactions that have already been settled.\n\n* **pending**: the sum of transactions that will be settled in the future.\n\n* **reserved**: the balance currently held in reserve.',
    }),
  conditionType: z
    .enum(['greaterThan', 'greaterThanOrEqual', 'lessThan', 'lessThanOrEqual'])
    .meta({
      description:
        'Define when you want to get notified about a balance change. Possible values:\n\n* **greaterThan**: the balance in the account(s) exceeds the specified `value`.\n\n* **greaterThanOrEqual**: the balance in the account(s) reaches or exceeds the specified `value`.\n\n* **lessThan**: the balance in the account(s) drops below the specified `value`.\n\n* **lessThanOrEqual**: the balance in the account(s) reaches to drops below the specified `value`.',
    }),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The value limit in the specified balance type and currency, in minor units.',
    }),
})

export type ConditionSchema = z.infer<typeof ConditionSchema>

export const BalanceWebhookSettingSchema = z.intersection(
  WebhookSettingSchema,
  z.object({
    conditions: z
      .array(ConditionSchema)
      .meta({
        description:
          'The list of settings and criteria for triggering the [balance webhook](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
      })
      .exactOptional(),
  }),
)

export type BalanceWebhookSettingSchema = z.infer<typeof BalanceWebhookSettingSchema>

export const BalanceWebhookSettingInfoSchema = z.object({
  conditions: z
    .array(ConditionSchema)
    .min(0)
    .max(20)
    .meta({
      description:
        'The array of conditions a balance change must meet for Adyen to send the webhook.',
    })
    .exactOptional(),
  currency: z
    .string()
    .min(1)
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    }),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description:
        'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
    }),
  target: TargetSchema.meta({
    description:
      'The type and ID of the resource about whose balance changes you want to be notified.',
  }),
  type: z
    .literal('balance')
    .meta({ description: 'The type of the webhook you are configuring. Set to **balance**.' }),
})

export type BalanceWebhookSettingInfoSchema = z.infer<typeof BalanceWebhookSettingInfoSchema>

export const TargetUpdateSchema = z.object({
  id: z
    .string()
    .min(1)
    .meta({
      description:
        "The unique identifier of the `target.type`. This can be the ID of your:\n\n* balance platform\n* account holder\n* account holder's balance account",
    })
    .exactOptional(),
  type: z
    .enum(['balanceAccount', 'accountHolder', 'balancePlatform'])
    .meta({
      description:
        'The resource for which you want to receive notifications. Possible values:\n\n* **balancePlatform**: receive notifications about balance changes in your entire balance platform.\n\n* **accountHolder**: receive notifications about balance changes of a specific user.\n\n* **balanceAccount**: receive notifications about balance changes in a specific balance account.',
    })
    .exactOptional(),
})

export type TargetUpdateSchema = z.infer<typeof TargetUpdateSchema>

export const BalanceWebhookSettingInfoUpdateSchema = z.object({
  conditions: z
    .array(ConditionSchema)
    .min(0)
    .max(20)
    .nullable()
    .meta({
      description:
        'The array of conditions a balance change must meet for Adyen to send the webhook.',
    })
    .exactOptional(),
  currency: z
    .string()
    .min(1)
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description:
        'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
    })
    .exactOptional(),
  target: TargetUpdateSchema.meta({
    description:
      'The type and ID of the resource about whose balance changes you want to be notified.',
  }).exactOptional(),
  type: z
    .literal('balance')
    .meta({ description: 'The type of the webhook you are configuring. Set to **balance**.' })
    .exactOptional(),
})

export type BalanceWebhookSettingInfoUpdateSchema = z.infer<
  typeof BalanceWebhookSettingInfoUpdateSchema
>

export const BeginScaDeviceRegistrationRequestSchema = z.object({
  name: z
    .string()
    .min(0)
    .max(64)
    .meta({
      description:
        'The name of the SCA device that you are registering. You can use it to help your users identify the device.',
    }),
  sdkOutput: z
    .string()
    .min(0)
    .max(20000)
    .meta({
      description:
        "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
    }),
})

export type BeginScaDeviceRegistrationRequestSchema = z.infer<
  typeof BeginScaDeviceRegistrationRequestSchema
>

export const ScaDeviceSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier of the SCA device you are registering.' }),
    name: z
      .string()
      .min(0)
      .max(64)
      .meta({
        description:
          'The name of the SCA device that you are registering. You can use it to help your users identify the device.',
      }),
    type: ScaDeviceTypeSchema.meta({
      description:
        'Type of device registered. \n\nPossible values: **ios**, **android**, **browser**. ',
    }),
  })
  .meta({
    description:
      'A resource that contains information about a device, including its unique ID, name, and type.',
  })

export type ScaDeviceSchema = z.infer<typeof ScaDeviceSchema>

export const BeginScaDeviceRegistrationResponseSchema = z.object({
  scaDevice: ScaDeviceSchema.exactOptional(),
  sdkInput: z
    .string()
    .max(20000)
    .meta({
      description:
        'A string that you must pass to the authentication SDK to continue with the registration process.',
    })
    .exactOptional(),
})

export type BeginScaDeviceRegistrationResponseSchema = z.infer<
  typeof BeginScaDeviceRegistrationResponseSchema
>

export const TopUpCounterpartySchema = z.object({
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) that is funding the top-up. ',
    }),
})

export type TopUpCounterpartySchema = z.infer<typeof TopUpCounterpartySchema>

export const TopUpAmountSchema = z.object({
  fixed: AmountDTOSchema.meta({
    description: 'The fixed amount with which you want to top up the balance account.',
  }).exactOptional(),
  target: AmountDTOSchema.meta({
    description: 'The target balance for the balance account that the top-up must achieve.',
  }).exactOptional(),
})

export type TopUpAmountSchema = z.infer<typeof TopUpAmountSchema>

export const ScheduleTypeSchema = z.enum(['weekdays', 'weekly', 'monthly'])

export type ScheduleTypeSchema = z.infer<typeof ScheduleTypeSchema>

export const ScheduleSchema = z.object({
  type: ScheduleTypeSchema.meta({
    description:
      'The type of schedule at which the top up is executed.\n* **weekdays**: pull in funds Monday-Friday at 07:00 AM in the local timezone of the balance account.\n\n* **weekly**: pull in funds every Monday at 07:00 AM in the local timezone of the balance account.\n\n* **monthly**: pull in funds every first of the month at 07:00 AM in the local timezone of the balance account.\n* **null** (default): continuous monitoring.',
  }),
})

export type ScheduleSchema = z.infer<typeof ScheduleSchema>

export const TriggerSchema = z.object({
  schedule: ScheduleSchema.meta({
    description:
      'Contains the details about the schedule that determines when the top up is executed.',
  }).exactOptional(),
  threshold: AmountDTOSchema.meta({
    description:
      'The balance threshold that triggers the top-up. If the balance falls below this amount, a top-up is initiated.',
  }),
})

export type TriggerSchema = z.infer<typeof TriggerSchema>

export const CreateRecurringTopUpSchema = z.object({
  counterparty: TopUpCounterpartySchema.meta({
    description: 'The details about the counterparty that is funding the top-up. ',
  }),
  description: z
    .string()
    .min(0)
    .max(140)
    .meta({
      description:
        'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
    }),
  referenceForBeneficiary: z
    .string()
    .min(0)
    .max(80)
    .meta({
      description:
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description:
        'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
    })
    .exactOptional(),
  topUpAmount: TopUpAmountSchema.meta({
    description:
      'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
  }),
  trigger: TriggerSchema.meta({
    description:
      'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
  }),
})

export type CreateRecurringTopUpSchema = z.infer<typeof CreateRecurringTopUpSchema>

export const ScaExemptionSchema = z
  .enum(['setByPlatform', 'initialLimit', 'lowerLimit', 'notRegulated', 'alreadyPerformed'])
  .meta({
    description:
      "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
  })

export type ScaExemptionSchema = z.infer<typeof ScaExemptionSchema>

export const CreateScaInformationSchema = z.object({
  exemption: ScaExemptionSchema.meta({
    description:
      "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
  }).exactOptional(),
  scaOnApproval: z
    .boolean()
    .meta({
      description:
        'Indicates whether to initiate Strong Customer Authentication (SCA) later, during approval, or immediately after you submit this request. Possible values:\n* **true**: you can initiate SCA later, during approval, for all pending transfer limits.\n* **false** (default): you initiate SCA immediately after submitting the transfer limit request.',
    })
    .exactOptional(),
})

export type CreateScaInformationSchema = z.infer<typeof CreateScaInformationSchema>

export const ScopeSchema = z
  .enum(['perDay', 'perTransaction'])
  .meta({
    description:
      'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
  })

export type ScopeSchema = z.infer<typeof ScopeSchema>

export const TransferTypeSchema = z
  .enum(['instant', 'all'])
  .meta({
    description:
      'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
  })

export type TransferTypeSchema = z.infer<typeof TransferTypeSchema>

export const CreateTransferLimitRequestSchema = z.object({
  amount: AmountSchema.meta({
    description:
      'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
  }),
  endsAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
    })
    .exactOptional(),
  reference: z
    .string()
    .meta({ description: 'Your reference for the transfer limit.' })
    .exactOptional(),
  scaInformation: CreateScaInformationSchema.meta({
    description: 'Information for the Strong Customer Authentication (SCA)',
  }).exactOptional(),
  scope: ScopeSchema.meta({
    description:
      'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
  }),
  startsAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
    })
    .exactOptional(),
  transferType: TransferTypeSchema.meta({
    description:
      'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
  }),
})

export type CreateTransferLimitRequestSchema = z.infer<typeof CreateTransferLimitRequestSchema>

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

export const ExecutionResultSchema = z.enum(['failed', 'succeeded', 'skipped'])

export type ExecutionResultSchema = z.infer<typeof ExecutionResultSchema>

export const FinishScaDeviceRegistrationRequestSchema = z.object({
  sdkOutput: z
    .string()
    .min(0)
    .max(20000)
    .meta({
      description:
        "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
    }),
})

export type FinishScaDeviceRegistrationRequestSchema = z.infer<
  typeof FinishScaDeviceRegistrationRequestSchema
>

export const FinishScaDeviceRegistrationResponseSchema = z.object({
  scaDevice: ScaDeviceSchema.exactOptional(),
})

export type FinishScaDeviceRegistrationResponseSchema = z.infer<
  typeof FinishScaDeviceRegistrationResponseSchema
>

export const LimitStatusSchema = z
  .enum(['active', 'inactive', 'pendingSCA', 'scheduled'])
  .meta({
    description:
      'The status of the transfer limit. Possible values:   \n* **active**: the limit is currently active.\n* **inactive**: the limit is currently inactive.\n* **pendingSCA**: the limit is pending until your user performs SCA.\n* **scheduled**: the limit is scheduled to become active at a future date.',
  })

export type LimitStatusSchema = z.infer<typeof LimitStatusSchema>

export const ListAssociationsResponseSchema = z.object({
  _links: LinkSchema.meta({
    description: 'A list of hyperlinks to resources related to this response.',
  }),
  data: z
    .array(AssociationListingSchema)
    .meta({ description: 'Contains a list of associations and their corresponding details.' }),
  itemsTotal: z
    .int32()
    .meta({ description: 'The total number of items available.', examples: [1] }),
  pagesTotal: z
    .int32()
    .meta({ description: 'The total number of pages available.', examples: [1] }),
})

export type ListAssociationsResponseSchema = z.infer<typeof ListAssociationsResponseSchema>

export const MandatePartyIdentificationSchema = z.object({
  fullName: z
    .string()
    .meta({
      description:
        'The full name of the entity that owns the bank account.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.',
    })
    .exactOptional(),
})

export type MandatePartyIdentificationSchema = z.infer<typeof MandatePartyIdentificationSchema>

export const MandateAccountIdentificationSchema = z.object({ type: z.string() })

export type MandateAccountIdentificationSchema = z.infer<typeof MandateAccountIdentificationSchema>

export const MandateBankAccountSchema = z.object({
  accountHolder: MandatePartyIdentificationSchema.meta({
    description: 'Contains information about the owner of the counterparty bank account.',
  }),
  accountIdentification: MandateAccountIdentificationSchema.meta({
    description:
      'Contains the bank account details of the counterparty. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
  }),
})

export type MandateBankAccountSchema = z.infer<typeof MandateBankAccountSchema>

export const MandateStatusSchema = z.enum(['pending', 'approved', 'cancelled'])

export type MandateStatusSchema = z.infer<typeof MandateStatusSchema>

export const MandateTypeSchema = z.literal('bacs')

export type MandateTypeSchema = z.infer<typeof MandateTypeSchema>

export const MandateSchema = z.object({
  balanceAccountId: z
    .string()
    .meta({
      description: 'The unique identifier of the balance account linked to the payment instrument.',
    })
    .exactOptional(),
  counterparty: MandateBankAccountSchema.meta({
    description: 'Contains information to identify the counterparty.',
  }).exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the mandate was created.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the mandate.' }).exactOptional(),
  paymentInstrumentId: z
    .string()
    .meta({ description: 'The unique identifier of the payment instrument linked to the mandate.' })
    .exactOptional(),
  status: MandateStatusSchema.meta({
    description:
      'The status of the mandate.\n\nPossible values: **pending**, **approved**, **cancelled**.',
  }).exactOptional(),
  type: MandateTypeSchema.meta({
    description: 'The type of mandate. Possible value: **bacs**.',
  }).exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the mandate was updated.' })
    .exactOptional(),
})

export type MandateSchema = z.infer<typeof MandateSchema>

export const ListMandatesResponseSchema = z.object({
  link: LinkSchema.meta({
    description: 'Contains links to the next and previous page whenever applicable.',
  }),
  mandates: z.array(MandateSchema).meta({ description: 'Contains a list of the mandates.' }),
})

export type ListMandatesResponseSchema = z.infer<typeof ListMandatesResponseSchema>

export const MandateUpdateSchema = z.object({
  paymentInstrumentId: z
    .string()
    .nullable()
    .meta({ description: 'The unique identifier of the payment instrument linked to the mandate.' })
    .exactOptional(),
})

export type MandateUpdateSchema = z.infer<typeof MandateUpdateSchema>

export const PayoutScheduleExecutionDetailsSchema = z.object({
  reason: z
    .string()
    .meta({
      description: 'Human readable reason for why execution was not successful if applicable.',
    })
    .exactOptional(),
  reasonCode: z
    .string()
    .meta({ description: 'Reason Code for why execution was not successful if applicable.' })
    .exactOptional(),
  transferId: z
    .string()
    .meta({ description: 'The id of the transfer from executing the payout.' })
    .exactOptional(),
})

export type PayoutScheduleExecutionDetailsSchema = z.infer<
  typeof PayoutScheduleExecutionDetailsSchema
>

export const PayoutScheduleExecutionSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The unique identifier of the payout execution.' })
    .exactOptional(),
  result: ExecutionResultSchema.meta({
    description:
      'The status of the payout execution.\n\nPossible values:\n- **succeeded**: The payout was sent successfully.\n- **failed**: The payout could not be sent because an error occurred.\n- **skipped**: The payout was not triggered as expected.',
  }).exactOptional(),
  resultDetails: PayoutScheduleExecutionDetailsSchema.meta({
    description: 'Contains information about the result of the payout execution.',
  }).exactOptional(),
  triggeredAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the payout execution was initiated.' })
    .exactOptional(),
})

export type PayoutScheduleExecutionSchema = z.infer<typeof PayoutScheduleExecutionSchema>

export const PayoutScheduleExecutionsSchema = z.object({
  payoutScheduleExecutions: z
    .array(PayoutScheduleExecutionSchema)
    .meta({ description: 'Contains a list of executions of the payout schedule.' }),
})

export type PayoutScheduleExecutionsSchema = z.infer<typeof PayoutScheduleExecutionsSchema>

export const PayoutSweepExecutionDetailsSchema = z.object({
  reason: z
    .string()
    .meta({
      description:
        'The human-readable reason for why the sweep execution was not successful, if applicable.',
    })
    .exactOptional(),
  reasonCode: z
    .string()
    .meta({
      description: 'The reason code for why the sweep execution was not successful, if applicable.',
    })
    .exactOptional(),
  sweepConfigurationDisabled: z
    .boolean()
    .meta({ description: 'Indicates whether the sweep configuration was disabled.' })
    .exactOptional(),
  transferId: z
    .string()
    .meta({
      description:
        'The unique identifier of the transfer created by the sweep execution, if applicable.',
    })
    .exactOptional(),
})

export type PayoutSweepExecutionDetailsSchema = z.infer<typeof PayoutSweepExecutionDetailsSchema>

export const PayoutSweepExecutionSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The unique identifier of the sweep execution.' })
    .exactOptional(),
  result: ExecutionResultSchema.meta({
    description:
      'The outcome of the sweep execution.\n\nPossible results:\n- **succeeded**: The sweep payout was completed successfully.\n- **failed**: The sweep payout was not completed due to an error.\n- **skipped**: The sweep payout was not triggered as expected.',
  }).exactOptional(),
  resultDetails: PayoutSweepExecutionDetailsSchema.meta({
    description: 'Details about the outcome of the sweep execution.',
  }).exactOptional(),
  triggeredAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp of when the execution was triggered.' })
    .exactOptional(),
})

export type PayoutSweepExecutionSchema = z.infer<typeof PayoutSweepExecutionSchema>

export const PayoutSweepExecutionsSchema = z.object({
  link: LinkSchema.meta({
    description: 'Contains links to the next and previous page whenever applicable.',
  }),
  sweepExecutions: z
    .array(PayoutSweepExecutionSchema)
    .meta({ description: 'Contains a list of executions of the sweep configuration.' }),
})

export type PayoutSweepExecutionsSchema = z.infer<typeof PayoutSweepExecutionsSchema>

export const RecurringTopUpSchema = z.object({
  counterparty: TopUpCounterpartySchema.meta({
    description: 'The details about the counterparty that is funding the top-up. ',
  }),
  description: z
    .string()
    .min(0)
    .max(140)
    .meta({
      description:
        'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
    }),
  id: z.string().meta({ description: 'The unique identifier of the top up.', readOnly: true }),
  referenceForBeneficiary: z
    .string()
    .min(0)
    .max(80)
    .meta({
      description:
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description:
        'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
    })
    .exactOptional(),
  topUpAmount: TopUpAmountSchema.meta({
    description:
      'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
  }),
  trigger: TriggerSchema.meta({
    description:
      'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
  }),
})

export type RecurringTopUpSchema = z.infer<typeof RecurringTopUpSchema>

export const TopUpAmountUpdateSchema = z.object({
  fixed: z
    .xor([AmountUpdateSchema, z.null()])
    .meta({ description: 'The fixed amount with which you want to top up the balance account.' })
    .exactOptional(),
  target: z
    .xor([AmountUpdateSchema, z.null()])
    .meta({
      description: 'The target balance for the balance account that the top-up must achieve.',
    })
    .exactOptional(),
})

export type TopUpAmountUpdateSchema = z.infer<typeof TopUpAmountUpdateSchema>

export const ScheduleUpdateSchema = z.object({
  type: ScheduleTypeSchema.meta({
    description:
      'The type of schedule at which the top up is executed.\n* **weekdays**: pull in funds Monday-Friday at 07:00 AM in the local timezone of the balance account.\n\n* **weekly**: pull in funds every Monday at 07:00 AM in the local timezone of the balance account.\n\n* **monthly**: pull in funds every first of the month at 07:00 AM in the local timezone of the balance account.\n* **null** (default): continuous monitoring.',
  }).exactOptional(),
})

export type ScheduleUpdateSchema = z.infer<typeof ScheduleUpdateSchema>

export const TriggerUpdateSchema = z.object({
  schedule: z
    .xor([ScheduleUpdateSchema, z.null()])
    .meta({
      description:
        'Contains the details about the schedule that determines when the top up is executed.',
    })
    .exactOptional(),
  threshold: AmountUpdateSchema.meta({
    description:
      'The balance threshold that triggers the top-up. If the balance falls below this amount, a top-up is initiated.',
  }).exactOptional(),
})

export type TriggerUpdateSchema = z.infer<typeof TriggerUpdateSchema>

export const RecurringTopUpUpdateSchema = z.object({
  description: z
    .string()
    .min(0)
    .max(140)
    .meta({
      description:
        'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
    })
    .exactOptional(),
  referenceForBeneficiary: z
    .string()
    .min(0)
    .max(80)
    .nullable()
    .meta({
      description:
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .nullable()
    .meta({
      description:
        'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
    })
    .exactOptional(),
  topUpAmount: TopUpAmountUpdateSchema.meta({
    description:
      'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
  }).exactOptional(),
  trigger: TriggerUpdateSchema.meta({
    description:
      'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
  }).exactOptional(),
})

export type RecurringTopUpUpdateSchema = z.infer<typeof RecurringTopUpUpdateSchema>

export const RecurringTopUpsResultSchema = z.object({
  link: LinkSchema,
  recurringTopUps: z.array(RecurringTopUpSchema),
})

export type RecurringTopUpsResultSchema = z.infer<typeof RecurringTopUpsResultSchema>

export const RemoveAssociationRequestSchema = z.object({
  entityId: z
    .string()
    .min(1)
    .max(100)
    .meta({ description: 'The unique identifier of the entity.' }),
  entityType: ScaEntityTypeSchema.meta({
    description:
      'The type of the entity.  \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    examples: ['accountHolder'],
  }),
  scaDeviceIds: z
    .array(z.string().length(30))
    .min(0)
    .max(5)
    .meta({
      description: 'A list of device ids associated with the entity that should be removed.',
    }),
})

export type RemoveAssociationRequestSchema = z.infer<typeof RemoveAssociationRequestSchema>

export const ScaEntitySchema = z.object({
  id: z
    .string()
    .min(0)
    .max(100)
    .meta({
      description: 'The unique identifier of the entity.',
      examples: ['AH9999Z99Z999999ZZZZ9999Z'],
    }),
  type: ScaEntityTypeSchema.meta({
    description:
      'The type of the entity that you are associating with the SCA device. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    examples: ['accountHolder'],
  }),
})

export type ScaEntitySchema = z.infer<typeof ScaEntitySchema>

export const ScaStatusSchema = z
  .enum(['notPerformed', 'pending', 'performed'])
  .meta({
    description:
      'The status of Strong Customer Authentication (SCA). Possible values:\n* **notPerformed**: the requester was unable to successfully authenticate the request using SCA, or has an SCA exemption.\n* **pending**: the request is pending SCA authentication.\n* **performed**: the request is successfully authenticated using SCA.',
  })

export type ScaStatusSchema = z.infer<typeof ScaStatusSchema>

export const ScaInformationSchema = z.object({
  exemption: ScaExemptionSchema.meta({
    description:
      "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
  }).exactOptional(),
  status: ScaStatusSchema.meta({
    description:
      'The status of Strong Customer Authentication (SCA). Possible values:\n* **notPerformed**: the requester was unable to successfully authenticate the request using SCA, or has an SCA exemption.\n* **pending**: the request is pending SCA authentication.\n* **performed**: the request is successfully authenticated using SCA.',
  }),
})

export type ScaInformationSchema = z.infer<typeof ScaInformationSchema>

export const SubmitScaAssociationRequestSchema = z.object({
  entities: z
    .array(ScaEntitySchema)
    .min(0)
    .max(5)
    .meta({ description: 'The list of entities to be associated.' }),
})

export type SubmitScaAssociationRequestSchema = z.infer<typeof SubmitScaAssociationRequestSchema>

export const SubmitScaAssociationResponseSchema = z.object({
  scaAssociations: z
    .array(AssociationSchema)
    .min(1)
    .meta({ description: 'List of associations created to the entities and their statuses.' }),
})

export type SubmitScaAssociationResponseSchema = z.infer<typeof SubmitScaAssociationResponseSchema>

export const SummarySchema = z.object({
  legalEntityId: z.string().meta({ description: 'The unique identifier of the legal entity.' }),
  taxYears: z
    .array(z.int32())
    .meta({ description: 'The tax years for which the legal entity has a tax form.' }),
})

export type SummarySchema = z.infer<typeof SummarySchema>

export const TaxFormSummaryResponseSchema = z.object({
  data: z
    .array(SummarySchema)
    .meta({
      description:
        'A list of tax form summaries, where each summary consists of the legal entity and the tax years in which the legal entity has a tax form.',
    }),
})

export type TaxFormSummaryResponseSchema = z.infer<typeof TaxFormSummaryResponseSchema>

export const TransferLimitSchema = z
  .object({
    amount: AmountSchema.meta({
      description:
        'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
    }),
    endsAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the transfer limit.' }),
    limitStatus: LimitStatusSchema.meta({
      description:
        'The status of the transfer limit. Possible values:   \n* **active**: the limit is currently active.\n* **inactive**: the limit is currently inactive.\n* **pendingSCA**: the limit is pending until your user performs SCA.\n* **scheduled**: the limit is scheduled to become active at a future date.',
    }),
    reference: z
      .string()
      .meta({ description: 'Your reference for the transfer limit.' })
      .exactOptional(),
    scaInformation: ScaInformationSchema.meta({
      description: 'Information for the Strong Customer Authentication (SCA)',
    }).exactOptional(),
    scope: ScopeSchema.meta({
      description:
        'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
    }),
    startsAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
      }),
    transferType: TransferTypeSchema.meta({
      description:
        'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
    }),
  })
  .meta({ description: 'The transfer limit configured to regulate outgoing transfers.' })

export type TransferLimitSchema = z.infer<typeof TransferLimitSchema>

export const TransferLimitListResponseSchema = z.object({
  transferLimits: z
    .array(TransferLimitSchema)
    .meta({ description: 'List of available transfer limits.' }),
})

export type TransferLimitListResponseSchema = z.infer<typeof TransferLimitListResponseSchema>

export const UKLocalMandateAccountIdentificationSchema = z.intersection(
  MandateAccountIdentificationSchema,
  z.object({
    accountNumber: z
      .string()
      .length(8)
      .meta({ description: 'The 8-digit bank account number, without separators or whitespace.' })
      .exactOptional(),
    sortCode: z
      .string()
      .length(6)
      .meta({
        description:
          'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      })
      .exactOptional(),
    type: z.string().default('ukLocal').meta({ description: '**ukLocal**' }).exactOptional(),
  }),
)

export type UKLocalMandateAccountIdentificationSchema = z.infer<
  typeof UKLocalMandateAccountIdentificationSchema
>

export const WebhookSettingsSchema = z.object({
  webhookSettings: z
    .array(WebhookSettingSchema)
    .meta({ description: 'The list of webhook settings.' })
    .exactOptional(),
})

export type WebhookSettingsSchema = z.infer<typeof WebhookSettingsSchema>

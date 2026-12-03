import * as z from 'zod'

export const AccountingCategoryResponseSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The unique ID of the accounting category.',
      examples: ['8d831292-f950-4c5a-83f9-030df8cacd3f'],
    }),
  name: z
    .string()
    .meta({ description: 'The name of the accounting category.', examples: ['Transportation'] }),
  code: z
    .string()
    .meta({ description: 'The code of the accounting category.', examples: ['305'] })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the accounting category was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2025-10-20T15:09:24Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the accounting category was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2025-10-20T15:09:24Z'],
    }),
  default_tax_rate_id: z
    .uuid()
    .meta({
      description:
        'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) applied to items in this accounting category unless overridden for a specific item.',
      examples: ['2a3520af-e6f7-416c-821e-0e83ffac1dfa'],
    })
    .exactOptional(),
})

export type AccountingCategoryResponseSchema = z.infer<typeof AccountingCategoryResponseSchema>

export const AccountingTaxRateSchema = z
  .object({
    name: z.string().min(1).max(20).meta({ description: 'The name of the tax.' }),
    percentage: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The tax rate that can be applied to financial records, such as expenses.' })

export type AccountingTaxRateSchema = z.infer<typeof AccountingTaxRateSchema>

export const AccountCurrencySchema = z
  .string()
  .regex(/^[A-Z]{3}$/)
  .meta({
    description: '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
  })

export type AccountCurrencySchema = z.infer<typeof AccountCurrencySchema>

export const AccountSchema = z
  .object({
    id: z.uuid().meta({ description: 'The account ID.' }),
    name: z.string().meta({ description: 'The account name.' }).exactOptional(),
    balance: z.number().meta({ description: 'The current balance on the account.' }),
    currency: AccountCurrencySchema,
    state: z
      .enum(['active', 'inactive'])
      .meta({ description: 'Indicates the state of the account.' }),
    public: z
      .boolean()
      .meta({
        description: 'Indicates whether the account is visible to other businesses on Revolut.',
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the account was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the account was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    account_type: z
      .enum(['current', 'merchant', 'savings', 'credit', 'debt', 'blocking', 'other'])
      .meta({
        description:
          "The type of the account.\n\n| Value | Description |\n| --- | --- |\n| **`current`** | Standard account for everyday spending and transfers. |\n| **`merchant`** | Account for receiving payments as a [merchant](https://developer.revolut.com/docs/guides/merchant/introduction), for example from sales, invoices, and payment requests. |\n| **`savings`** | Savings account, such as a vault or cashback account. |\n| **`credit`** | Account associated with a credit card. |\n| **`debt`** | Account holding funds blocked or collected on behalf of a government authority. The account holder can't use these funds, and they contribute to the total negative balance. |\n| **`blocking`** | Account holding funds temporarily blocked during a compliance review. |\n| **`other`** | Any account type not covered by the above categories. |",
      }),
  })
  .meta({ description: '' })

export type AccountSchema = z.infer<typeof AccountSchema>

export const AccountsSchema = z.array(AccountSchema)

export type AccountsSchema = z.infer<typeof AccountsSchema>

export const BeneficiaryAddressSchema = z
  .object({
    street_line1: z
      .string()
      .meta({ description: 'Street line 1 information.', examples: ['Revolut LTD'] })
      .exactOptional(),
    street_line2: z
      .string()
      .meta({ description: 'Street line 2 information.', examples: ['1 Canada Square'] })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description: 'The name of the region (state or province), for example, Ontario for Canada.',
        examples: ['Ontario'],
      })
      .exactOptional(),
    city: z
      .string()
      .meta({ description: 'The name of the city.', examples: ['London'] })
      .exactOptional(),
    country: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .meta({
        description:
          'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
        examples: ['GB'],
      }),
    postcode: z
      .string()
      .meta({ description: 'The postcode of the counterparty address.', examples: ['E14 5AB'] }),
  })
  .meta({ description: 'The address of the counterparty.' })

export type BeneficiaryAddressSchema = z.infer<typeof BeneficiaryAddressSchema>

export const BankCountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2}$/)
  .meta({
    description:
      'The country of the bank, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    examples: ['GB'],
  })

export type BankCountryCodeSchema = z.infer<typeof BankCountryCodeSchema>

export const PaymentSystemSchema = z
  .enum([
    'chaps',
    'bacs',
    'faster_payments',
    'sepa',
    'swift',
    'ach',
    'elixir',
    'sorbnet',
    'nics',
    'rix',
    'sumclearing',
  ])
  .meta({
    description: 'Indicates the payment scheme used to execute transactions.',
    examples: ['swift'],
  })

export type PaymentSystemSchema = z.infer<typeof PaymentSystemSchema>

export const EstimatedTimeSchema = z
  .object({
    unit: z
      .enum(['days', 'hours'])
      .meta({
        description: 'The estimated time unit of the inbound transfer of the funds.',
        examples: ['days'],
      }),
    min: z
      .int()
      .meta({ description: 'The minimum time estimate.', examples: [1] })
      .exactOptional(),
    max: z
      .int()
      .meta({ description: 'The maximum time estimate.', examples: [3] })
      .exactOptional(),
  })
  .meta({
    description:
      'The estimated time of the inbound transfer of the funds, i.e. when we expect the recipient to receive the transfer.',
  })

export type EstimatedTimeSchema = z.infer<typeof EstimatedTimeSchema>

export const AccountBankDetailsItemSchema = z
  .object({
    iban: z.string().meta({ description: 'The IBAN number.' }).exactOptional(),
    bic: z
      .string()
      .meta({ description: 'The BIC number, also known as SWIFT code.' })
      .exactOptional(),
    account_no: z.string().meta({ description: 'The account number.' }).exactOptional(),
    sort_code: z.string().meta({ description: 'The sort code of the account.' }).exactOptional(),
    routing_number: z
      .string()
      .meta({ description: 'The routing number of the account.' })
      .exactOptional(),
    beneficiary: z.string().meta({ description: 'The name of the counterparty.' }),
    beneficiary_address: BeneficiaryAddressSchema,
    bank_country: BankCountryCodeSchema.exactOptional(),
    pooled: z
      .boolean()
      .meta({ description: 'Indicates whether the account address is pooled or unique.' })
      .exactOptional(),
    unique_reference: z
      .string()
      .meta({ description: 'The reference of the pooled account.' })
      .exactOptional(),
    schemes: z
      .array(PaymentSystemSchema)
      .meta({ description: 'The schemes that are available for this currency account.' }),
    estimated_time: EstimatedTimeSchema,
  })
  .meta({ description: '' })

export type AccountBankDetailsItemSchema = z.infer<typeof AccountBankDetailsItemSchema>

export const AccountBankDetailsItemsSchema = z
  .array(AccountBankDetailsItemSchema)
  .meta({ description: 'Indicates the payment scheme used to execute transactions.' })

export type AccountBankDetailsItemsSchema = z.infer<typeof AccountBankDetailsItemsSchema>

export const AccountNameValidationReasonUKSchema = z
  .object({
    type: z
      .enum(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop'])
      .meta({
        description:
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor UK, the values is: `uk_cop`.',
      })
      .exactOptional(),
    code: z
      .enum([
        'close_match',
        'individual_account_name_matched',
        'company_account_name_matched',
        'individual_account_close_match',
        'company_account_close_match',
        'not_matched',
        'account_does_not_exist',
        'account_switched',
        'cannot_be_checked',
      ])
      .meta({
        description:
          "The reason code.\nPossible values for UK:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name, the account type is correct. The actual name is returned. |\n| **`individual_account_name_matched`** | The names match but the counterparty is an individual, not a business. |\n| **`company_account_name_matched`** | The names match but the counterparty is a business, not an individual. |\n| **`individual_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect – the counterparty is an individual, not a business. The actual name is returned. |\n| **`company_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect - the counterparty is a business, not an individual. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
  })

export type AccountNameValidationReasonUKSchema = z.infer<
  typeof AccountNameValidationReasonUKSchema
>

export const AccountNameValidationReasonAUSchema = z
  .object({
    type: z
      .enum(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop'])
      .meta({
        description:
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor AU, the value is: `au_cop`.',
      })
      .exactOptional(),
    code: z
      .enum([
        'close_match',
        'individual_account_name_matched',
        'company_account_name_matched',
        'individual_account_close_match',
        'company_account_close_match',
        'not_matched',
        'account_does_not_exist',
        'account_switched',
        'cannot_be_checked',
      ])
      .meta({
        description:
          "The reason code.\nPossible values for AU:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** (business accounts): | The provided name is similar to the account name. The actual name is returned. Mismatched account type is corrected. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A code which explains why a given result was returned, and the service that returned it.\nIn some cases, it may provide more details about the result.',
  })

export type AccountNameValidationReasonAUSchema = z.infer<
  typeof AccountNameValidationReasonAUSchema
>

export const AccountNameValidationReasonROSchema = z
  .object({
    type: z
      .enum(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop'])
      .meta({
        description:
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor RO, the value is: `ro_cop`.',
      })
      .exactOptional(),
    code: z
      .enum([
        'close_match',
        'individual_account_name_matched',
        'company_account_name_matched',
        'individual_account_close_match',
        'company_account_close_match',
        'not_matched',
        'account_does_not_exist',
        'account_switched',
        'cannot_be_checked',
      ])
      .meta({
        description:
          'The reason code.\nPossible values for RO:\n\n| Value | Description |\n| --- | --- |\n| **`cannot_be_checked`** | The account cannot be checked. |',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A code which explains why a given result was returned, and the service that returned it.',
  })

export type AccountNameValidationReasonROSchema = z.infer<
  typeof AccountNameValidationReasonROSchema
>

export const AccountNameValidationReasonEURSchema = z
  .object({
    type: z
      .enum(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop'])
      .meta({
        description:
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor EUR, the value is: `eu_cop`.',
      })
      .exactOptional(),
    code: z
      .enum([
        'close_match',
        'individual_account_name_matched',
        'company_account_name_matched',
        'individual_account_close_match',
        'company_account_close_match',
        'not_matched',
        'account_does_not_exist',
        'account_switched',
        'cannot_be_checked',
      ])
      .meta({
        description:
          "The reason code.\nPossible values for EUR:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
  })

export type AccountNameValidationReasonEURSchema = z.infer<
  typeof AccountNameValidationReasonEURSchema
>

export const AmountSchema = z.number().meta({ description: 'The amount of money.' })

export type AmountSchema = z.infer<typeof AmountSchema>

export const CurrencySchema = z
  .string()
  .regex(/^[A-Z]{3}$/)
  .meta({
    description: '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
  })

export type CurrencySchema = z.infer<typeof CurrencySchema>

export const AmountWithCurrencySchema = z
  .object({
    amount: z.number().meta({ description: 'The amount of the transaction.' }).exactOptional(),
    currency: CurrencySchema.exactOptional(),
  })
  .meta({ description: '' })

export type AmountWithCurrencySchema = z.infer<typeof AmountWithCurrencySchema>

export const UpdateCounterpartyPaymentMethodAddressSchema = z
  .object({
    street_line1: z
      .string()
      .max(100)
      .meta({ description: 'Street line 1 information.', examples: ['7 Revolut Street'] }),
    street_line2: z
      .string()
      .max(100)
      .meta({ description: 'Street line 2 information.', examples: ['Floor 3'] })
      .exactOptional(),
    region: z
      .string()
      .max(50)
      .meta({
        description: 'The name of the region (state or province), for example, Ontario for Canada.',
        examples: ['Greater London'],
      })
      .exactOptional(),
    city: z
      .string()
      .max(50)
      .meta({ description: 'The name of the city.', examples: ['London'] }),
    country: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .meta({
        description:
          'The country of the counterparty, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
        examples: ['GB'],
      }),
    postcode: z
      .string()
      .max(15)
      .meta({ description: 'The postcode of the counterparty address.', examples: ['EC2V 8PH'] }),
  })
  .meta({
    description:
      "The updated address for the counterparty's payment method. All required fields must be provided.",
  })

export type UpdateCounterpartyPaymentMethodAddressSchema = z.infer<
  typeof UpdateCounterpartyPaymentMethodAddressSchema
>

export const UpdateCounterpartyPaymentMethodRequestSchema = z
  .object({ address: UpdateCounterpartyPaymentMethodAddressSchema })
  .meta({ description: "The request body for updating a counterparty's payment method address." })

export type UpdateCounterpartyPaymentMethodRequestSchema = z.infer<
  typeof UpdateCounterpartyPaymentMethodRequestSchema
>

export const BusinessMerchantCategorySchema = z.enum([
  'health',
  'general',
  'services',
  'airlines',
  'transport',
  'accommodation',
  'utilities',
  'shopping',
  'financial',
  'furniture',
  'hardware',
  'groceries',
  'fuel',
  'entertainment',
  'software',
  'restaurants',
  'advertising',
  'cash',
  'education',
  'government',
])

export type BusinessMerchantCategorySchema = z.infer<typeof BusinessMerchantCategorySchema>

export const CardInvitationIdSchema = z
  .uuid()
  .meta({ description: 'The ID of the card invitation.' })

export type CardInvitationIdSchema = z.infer<typeof CardInvitationIdSchema>

export const CardInvitationStateSchema = z
  .enum(['created', 'expired', 'failed', 'redeemed'])
  .meta({
    description:
      'The current state of the card invitation:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | Invitation has been created but not yet claimed. |\n| **`expired`** | Invitation has expired due to expiry date being reached or manual cancellation. |\n| **`failed`** | Invitation claim attempt failed. |\n| **`redeemed`** | Invitation has been successfully claimed. |\n\nTo learn more about card invitation lifecycle, see the guide: [Manage card invitations → Card invitation state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state).',
  })

export type CardInvitationStateSchema = z.infer<typeof CardInvitationStateSchema>

export const CardInvitationCreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the card invitation was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  })

export type CardInvitationCreatedAtSchema = z.infer<typeof CardInvitationCreatedAtSchema>

export const CardInvitationUpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the card invitation was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  })

export type CardInvitationUpdatedAtSchema = z.infer<typeof CardInvitationUpdatedAtSchema>

export const CardInvitationExpiryDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time after which this card invitation expires if not claimed or cancelled before then.\nSpecified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n:::note\nOnly returned for invitations in state `created`.\n:::tip\nFor other states, to find out when a card invitation transitioned to its [final state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state), check the `updated_at` value. \n:::',
    examples: ['2025-10-20T15:09:24Z'],
  })

export type CardInvitationExpiryDateSchema = z.infer<typeof CardInvitationExpiryDateSchema>

export const CardInvitationCardIdSchema = z
  .uuid()
  .meta({
    description:
      'The ID of the card issued after this invitation was claimed. \n:::note\nOnly returned for invitations in state `redeemed`.\n:::\n',
  })

export type CardInvitationCardIdSchema = z.infer<typeof CardInvitationCardIdSchema>

export const CardInvitationCreatedHolderIdSchema = z
  .uuid()
  .meta({
    description:
      'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.',
  })

export type CardInvitationCreatedHolderIdSchema = z.infer<
  typeof CardInvitationCreatedHolderIdSchema
>

export const CardInvitationHolderIdSchema = z
  .uuid()
  .meta({
    description:
      'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.\n\n:::note\nIf the team member has been deleted since the invitation was created, the `holder_id` is not returned.\n:::',
  })

export type CardInvitationHolderIdSchema = z.infer<typeof CardInvitationHolderIdSchema>

export const CardInvitationVirtualSchema = z
  .boolean()
  .meta({
    description:
      'Specifies whether the issued card will be a virtual (`true`) or physical (`false`) one.',
  })

export type CardInvitationVirtualSchema = z.infer<typeof CardInvitationVirtualSchema>

export const CardInvitationLabelSchema = z.string().meta({ description: 'The label of the card.' })

export type CardInvitationLabelSchema = z.infer<typeof CardInvitationLabelSchema>

export const SpendingPeriodSchemaSchema = z.union([z.any(), z.any()])

export type SpendingPeriodSchemaSchema = z.infer<typeof SpendingPeriodSchemaSchema>

export const CardInvitationSpendingPeriodSchema = SpendingPeriodSchemaSchema.meta({
  description:
    "The controls for the card's spending period.\n\nThey specify the dates when the card will become available or unavailable for spending, and define what happens after the end date.",
})

export type CardInvitationSpendingPeriodSchema = z.infer<typeof CardInvitationSpendingPeriodSchema>

export const CardInvitationCategoriesSchema = z
  .array(BusinessMerchantCategorySchema)
  .meta({
    description:
      'The list of merchant categories that will be available for card spending.             \nIf this parameter is not specified, categories are not restricted.',
  })

export type CardInvitationCategoriesSchema = z.infer<typeof CardInvitationCategoriesSchema>

export const CardInvitationCountriesSchema = z
  .array(
    z
      .string()
      .regex(/^[A-Z]{2}$/)
      .meta({ examples: ['GB'] }),
  )
  .meta({
    description:
      'The list of countries where the team member will be able to use the card.\nSpecified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  })

export type CardInvitationCountriesSchema = z.infer<typeof CardInvitationCountriesSchema>

export const CardInvitationAccountsSchema = z
  .array(z.uuid())
  .meta({ description: 'The list of accounts that will be linked to the card.' })

export type CardInvitationAccountsSchema = z.infer<typeof CardInvitationAccountsSchema>

export const TransactionLimitCurrencySchema = z
  .string()
  .regex(/^[A-Z]{3}$/)
  .meta({
    description:
      'The currency of the spending limit, provided as [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code in upper case.',
  })

export type TransactionLimitCurrencySchema = z.infer<typeof TransactionLimitCurrencySchema>

export const SpendingLimitSingleTransactionSchema = z
  .object({
    amount: z.number().meta({ description: 'The value of the spending limit.' }),
    currency: TransactionLimitCurrencySchema,
  })
  .meta({ description: 'The limit for a single transaction.' })

export type SpendingLimitSingleTransactionSchema = z.infer<
  typeof SpendingLimitSingleTransactionSchema
>

export const SpendingLimitPeriodicSchema = z
  .object({
    amount: z.number().meta({ description: 'The value of the spending limit.' }),
    currency: TransactionLimitCurrencySchema,
  })
  .meta({ description: 'The limit for transactions within a given period.' })

export type SpendingLimitPeriodicSchema = z.infer<typeof SpendingLimitPeriodicSchema>

export const SpendingLimitsSchemaSchema = z
  .object({
    single: SpendingLimitSingleTransactionSchema.meta({
      description: 'The limit for a single transaction.',
    }).exactOptional(),
    day: SpendingLimitPeriodicSchema.meta({
      description: 'The daily limit for transactions.',
    }).exactOptional(),
    week: SpendingLimitPeriodicSchema.meta({
      description: 'The weekly limit for transactions.',
    }).exactOptional(),
    month: SpendingLimitPeriodicSchema.meta({
      description: 'The monthly limit for transactions.',
    }).exactOptional(),
    quarter: SpendingLimitPeriodicSchema.meta({
      description: 'The quarterly limit for transactions.',
    }).exactOptional(),
    year: SpendingLimitPeriodicSchema.meta({
      description: 'The yearly limit for transactions.',
    }).exactOptional(),
    all_time: SpendingLimitPeriodicSchema.meta({
      description: 'The all-time limit for transactions.',
    }).exactOptional(),
  })
  .meta({
    examples: [
      { single: { amount: 200.22, currency: 'GBP' }, week: { amount: 200.44, currency: 'GBP' } },
    ],
  })

export type SpendingLimitsSchemaSchema = z.infer<typeof SpendingLimitsSchemaSchema>

export const MerchantControlsSchemaSchema = z
  .object({
    control_type: z
      .enum(['block', 'allow'])
      .meta({
        description:
          'The type of control to apply.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`allow`** | Permits only the specified merchants. |\n| **`block`** | Blocks the specified merchants. |',
      }),
    merchant_ids: z
      .array(z.uuid())
      .min(1)
      .max(20)
      .meta({
        description:
          'The list of IDs of merchants to which the control applies.\n\n:::tip\nTo find merchant IDs, check transaction details (→ `merchant.id`).\nYou can fetch transaction details for a [specific transaction](https://developer.revolut.com/docs/api/business#get-transaction#response) or for [all transactions](https://developer.revolut.com/docs/api/business#get-transactions#response).\n:::',
      }),
  })
  .meta({ description: 'The merchant-level controls for card spending.' })

export type MerchantControlsSchemaSchema = z.infer<typeof MerchantControlsSchemaSchema>

export const MccControlTypeSchema = z
  .literal('allow')
  .meta({ description: 'The type of control to apply.' })

export type MccControlTypeSchema = z.infer<typeof MccControlTypeSchema>

export const MccsSchema = z
  .array(
    z
      .string()
      .regex(/^[0-9]{4}$/)
      .meta({
        description:
          'A 4-digit [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category code.',
        examples: ['7033'],
      }),
  )
  .min(1)
  .max(100)
  .refine((val) => new Set(val).size === val.length)
  .meta({
    description:
      'The list of [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes to which the control applies.',
  })

export type MccsSchema = z.infer<typeof MccsSchema>

export const MccControlsSchemaSchema = z
  .object({ control_type: MccControlTypeSchema, mccs: MccsSchema })
  .meta({
    description:
      'The MCC controls for card spending.\nThey restrict card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
  })

export type MccControlsSchemaSchema = z.infer<typeof MccControlsSchemaSchema>

export const CardInvitationCreatedResponseSchema = z.object({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: CardInvitationExpiryDateSchema.exactOptional(),
  holder_id: CardInvitationCreatedHolderIdSchema.exactOptional(),
  virtual: CardInvitationVirtualSchema,
  label: CardInvitationLabelSchema.exactOptional(),
  spending_limits: SpendingLimitsSchemaSchema.exactOptional(),
  spending_period: CardInvitationSpendingPeriodSchema.exactOptional(),
  categories: CardInvitationCategoriesSchema.exactOptional(),
  merchant_controls: MerchantControlsSchemaSchema.exactOptional(),
  mcc_controls: MccControlsSchemaSchema.exactOptional(),
  countries: CardInvitationCountriesSchema.exactOptional(),
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationCreatedResponseSchema = z.infer<
  typeof CardInvitationCreatedResponseSchema
>

export const SpendProgramSchema = z
  .object({ label: z.string().max(30).meta({ description: 'The name of the spend program.' }) })
  .meta({
    description:
      'The [spend program](https://help.revolut.com/business/help/making-paymentsbusiness/spend-controls/setting-card-presets-for-my-team-members/) assigned to the card.\n:::note\nTo use this property, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
    readOnly: true,
  })

export type SpendProgramSchema = z.infer<typeof SpendProgramSchema>

export const CardInvitationUpdatedResponseSchema = z.object({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: CardInvitationExpiryDateSchema.exactOptional(),
  holder_id: CardInvitationCreatedHolderIdSchema.exactOptional(),
  virtual: CardInvitationVirtualSchema,
  label: CardInvitationLabelSchema.exactOptional(),
  spend_program: SpendProgramSchema.exactOptional(),
  spending_limits: SpendingLimitsSchemaSchema.exactOptional(),
  spending_period: CardInvitationSpendingPeriodSchema.exactOptional(),
  categories: CardInvitationCategoriesSchema.exactOptional(),
  merchant_controls: MerchantControlsSchemaSchema.exactOptional(),
  mcc_controls: MccControlsSchemaSchema.exactOptional(),
  countries: CardInvitationCountriesSchema.exactOptional(),
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationUpdatedResponseSchema = z.infer<
  typeof CardInvitationUpdatedResponseSchema
>

export const CardInvitationResponseSchema = z.object({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: CardInvitationExpiryDateSchema.exactOptional(),
  card_id: CardInvitationCardIdSchema.exactOptional(),
  holder_id: CardInvitationHolderIdSchema.exactOptional(),
  virtual: CardInvitationVirtualSchema,
  label: CardInvitationLabelSchema.exactOptional(),
  spend_program: SpendProgramSchema.exactOptional(),
  spending_limits: SpendingLimitsSchemaSchema.exactOptional(),
  spending_period: CardInvitationSpendingPeriodSchema.exactOptional(),
  categories: CardInvitationCategoriesSchema.exactOptional(),
  merchant_controls: MerchantControlsSchemaSchema.exactOptional(),
  mcc_controls: MccControlsSchemaSchema.exactOptional(),
  countries: CardInvitationCountriesSchema.exactOptional(),
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationResponseSchema = z.infer<typeof CardInvitationResponseSchema>

export const CardInvitationsResponseSchema = z
  .array(CardInvitationResponseSchema)
  .meta({ description: 'A list of card invitations' })

export type CardInvitationsResponseSchema = z.infer<typeof CardInvitationsResponseSchema>

export const CardIdSchema = z.uuid().meta({ description: 'The ID of the card.' })

export type CardIdSchema = z.infer<typeof CardIdSchema>

export const CardHolderIdSchema = z
  .uuid()
  .meta({
    description:
      'The ID of the team member who is the holder of the card.\nIf the card belongs to the business, this will be empty.\n\nFor more information, see the guides: [Manage Cards - Create a virtual card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#create-a-virtual-card).',
  })

export type CardHolderIdSchema = z.infer<typeof CardHolderIdSchema>

export const CardContactSchema = z.uuid().meta({ description: "One of the card's contacts." })

export type CardContactSchema = z.infer<typeof CardContactSchema>

export const CardContactsSchema = z
  .array(CardContactSchema)
  .min(1)
  .max(5)
  .refine((val) => new Set(val).size === val.length)
  .meta({
    description:
      'The list of contacts for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).',
  })

export type CardContactsSchema = z.infer<typeof CardContactsSchema>

export const CardCreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the card was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  })

export type CardCreatedAtSchema = z.infer<typeof CardCreatedAtSchema>

export const CardUpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the card was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  })

export type CardUpdatedAtSchema = z.infer<typeof CardUpdatedAtSchema>

export const CardProductSchema = z
  .object({ code: z.string().meta({ description: 'The code of the card product.' }) })
  .meta({
    description:
      'The card product offered by the card provider for this card.\nIn other words, the program that the card was issued under.\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
  })

export type CardProductSchema = z.infer<typeof CardProductSchema>

export const CardVirtualSchema = z
  .boolean()
  .meta({ description: 'Specifies whether the card is virtual (`true`) or physical (`false`).' })

export type CardVirtualSchema = z.infer<typeof CardVirtualSchema>

export const CardLastDigitsSchema = z
  .string()
  .regex(/^[0-9]{4}$/)
  .meta({ description: "The last 4 digits of the card's PAN." })

export type CardLastDigitsSchema = z.infer<typeof CardLastDigitsSchema>

export const CardExpirySchema = z
  .string()
  .regex(/^(0[1-9]|1[0-2])\/[0-9]{4}$/)
  .meta({ description: 'The card expiration date.' })

export type CardExpirySchema = z.infer<typeof CardExpirySchema>

export const CardLabelSchema = z.string().meta({ description: 'The label of the card.' })

export type CardLabelSchema = z.infer<typeof CardLabelSchema>

export const CardReferenceSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(30)
      .meta({ description: 'The name of the card reference.\nMust be unique.' }),
    value: z.string().min(1).max(50).meta({ description: 'The value for this reference.' }),
  })
  .meta({
    description:
      'Reference for the card.\nOne of the name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, the new references are only applied to future transactions.\nExisting transaction are not affected.\n:::',
    examples: [{ name: 'PNR', value: 'RT12345' }],
  })

export type CardReferenceSchema = z.infer<typeof CardReferenceSchema>

export const CardReferencesSchema = z
  .array(CardReferenceSchema)
  .min(1)
  .max(5)
  .refine((val) => new Set(val).size === val.length)
  .meta({
    description:
      'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present).\n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions.\nExisting transaction are not affected.\n:::',
    examples: [
      [
        { name: 'PNR', value: 'RT12345' },
        { name: 'Traveller', value: 'John Smith' },
      ],
    ],
  })

export type CardReferencesSchema = z.infer<typeof CardReferencesSchema>

export const CardStateSchema = z
  .enum(['created', 'pending', 'active', 'frozen', 'locked'])
  .meta({
    description:
      "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
  })

export type CardStateSchema = z.infer<typeof CardStateSchema>

export const CardCanBeUnlockedSchema = z
  .boolean()
  .meta({
    description:
      "Returned for locked cards (`state=locked`).\nIndicates whether the card can be [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) manually (via API or in-app).\nIf `true`, you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock the card.\n\n:::info\nCards can be locked for various reasons.\nFor example, a card can be locked by the user, due to spending period settings, or automatically by the system.\nOnly certain types of lock can be lifted manually.\n:::",
  })

export type CardCanBeUnlockedSchema = z.infer<typeof CardCanBeUnlockedSchema>

export const CardSpendingPeriodSchema = SpendingPeriodSchemaSchema.meta({
  description:
    "The controls for the card's spending period.\n\nThey specify the dates when the card becomes available or unavailable for spending, and define what happens after the end date.",
})

export type CardSpendingPeriodSchema = z.infer<typeof CardSpendingPeriodSchema>

export const CardBusinessMerchantCategoriesSchema = z
  .array(BusinessMerchantCategorySchema)
  .meta({
    description:
      'The list of merchant categories that are available for card spending. If not specified, categories are not restricted.',
  })

export type CardBusinessMerchantCategoriesSchema = z.infer<
  typeof CardBusinessMerchantCategoriesSchema
>

export const CardMerchantControlsSchema = MerchantControlsSchemaSchema.meta({
  description:
    'The merchant-level controls for card spending.\n\nThey block or allow the card to only transact with specific merchants.',
})

export type CardMerchantControlsSchema = z.infer<typeof CardMerchantControlsSchema>

export const CardCountriesSchema = z
  .array(
    z
      .string()
      .regex(/^[A-Z]{2}$/)
      .meta({ examples: ['GB'] }),
  )
  .meta({
    description:
      'The list of countries where the card can be used, specified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  })

export type CardCountriesSchema = z.infer<typeof CardCountriesSchema>

export const CardAccountsSchema = z
  .array(z.uuid())
  .meta({ description: 'The list of linked accounts.' })

export type CardAccountsSchema = z.infer<typeof CardAccountsSchema>

export const CardCreatedResponseSchema = z.object({
  id: CardIdSchema,
  holder_id: CardHolderIdSchema.exactOptional(),
  contact_ids: CardContactsSchema.exactOptional(),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  product: CardProductSchema.exactOptional(),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: CardLabelSchema.exactOptional(),
  references: CardReferencesSchema.exactOptional(),
  state: CardStateSchema.meta({ description: 'The state that the card is in.' }),
  can_be_unlocked: CardCanBeUnlockedSchema.exactOptional(),
  spending_limits: SpendingLimitsSchemaSchema.exactOptional(),
  spending_period: CardSpendingPeriodSchema.exactOptional(),
  categories: CardBusinessMerchantCategoriesSchema.exactOptional(),
  merchant_controls: CardMerchantControlsSchema.exactOptional(),
  mcc_controls: MccControlsSchemaSchema.exactOptional(),
  countries: CardCountriesSchema.exactOptional(),
  accounts: CardAccountsSchema,
})

export type CardCreatedResponseSchema = z.infer<typeof CardCreatedResponseSchema>

export const CardResponseSchema = z.object({
  id: CardIdSchema,
  holder_id: CardHolderIdSchema.exactOptional(),
  contact_ids: CardContactsSchema.exactOptional(),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  product: CardProductSchema.exactOptional(),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: CardLabelSchema.exactOptional(),
  references: CardReferencesSchema.exactOptional(),
  state: CardStateSchema,
  can_be_unlocked: CardCanBeUnlockedSchema.exactOptional(),
  spend_program: SpendProgramSchema.exactOptional(),
  spending_limits: SpendingLimitsSchemaSchema.exactOptional(),
  spending_period: CardSpendingPeriodSchema.exactOptional(),
  categories: CardBusinessMerchantCategoriesSchema.exactOptional(),
  merchant_controls: CardMerchantControlsSchema.exactOptional(),
  mcc_controls: MccControlsSchemaSchema.exactOptional(),
  countries: CardCountriesSchema.exactOptional(),
  accounts: CardAccountsSchema,
})

export type CardResponseSchema = z.infer<typeof CardResponseSchema>

export const CardsResponseSchema = z
  .array(CardResponseSchema)
  .meta({ description: 'A list of cards.' })

export type CardsResponseSchema = z.infer<typeof CardsResponseSchema>

export const CardTerminatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the card was terminated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only returned for cards in the `terminated` state. This is distinct from `updated_at`, as a terminated card can still have updates after termination.',
    examples: ['2026-07-22T11:15:41.113202Z'],
  })

export type CardTerminatedAtSchema = z.infer<typeof CardTerminatedAtSchema>

export const CardStateWithTerminatedSchema = z
  .enum(['created', 'pending', 'active', 'frozen', 'locked', 'terminated'])
  .meta({
    description:
      "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n| **`terminated`** | The card is terminated and cannot be used. This is a final state and cannot be reversed. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
  })

export type CardStateWithTerminatedSchema = z.infer<typeof CardStateWithTerminatedSchema>

export const SpendingLimitPeriodicWithUsageSchema = z
  .intersection(
    SpendingLimitPeriodicSchema,
    z.object({
      usage: z
        .number()
        .min(0)
        .meta({
          description:
            'The amount used within the current spending-limit period, in the same currency and decimal representation as `amount`. Returned only when usage data is available.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The limit for transactions within a given period, including spending limit utilisation.',
  })

export type SpendingLimitPeriodicWithUsageSchema = z.infer<
  typeof SpendingLimitPeriodicWithUsageSchema
>

export const SpendingLimitsWithUsageSchema = z
  .object({
    single: SpendingLimitSingleTransactionSchema.meta({
      description: 'The limit for a single transaction.',
    }).exactOptional(),
    day: SpendingLimitPeriodicWithUsageSchema.meta({
      description: 'The daily limit for transactions.',
    }).exactOptional(),
    week: SpendingLimitPeriodicWithUsageSchema.meta({
      description: 'The weekly limit for transactions.',
    }).exactOptional(),
    month: SpendingLimitPeriodicWithUsageSchema.meta({
      description: 'The monthly limit for transactions.',
    }).exactOptional(),
    quarter: SpendingLimitPeriodicWithUsageSchema.meta({
      description: 'The quarterly limit for transactions.',
    }).exactOptional(),
    year: SpendingLimitPeriodicWithUsageSchema.meta({
      description: 'The yearly limit for transactions.',
    }).exactOptional(),
    all_time: SpendingLimitPeriodicWithUsageSchema.meta({
      description: 'The all-time limit for transactions.',
    }).exactOptional(),
  })
  .meta({
    description:
      'All spending limits set for the card, including spending limit utilisation for periodic limits.',
  })

export type SpendingLimitsWithUsageSchema = z.infer<typeof SpendingLimitsWithUsageSchema>

export const CardResponseWithTerminatedSchema = z.object({
  id: CardIdSchema,
  holder_id: CardHolderIdSchema.exactOptional(),
  contact_ids: CardContactsSchema.exactOptional(),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  terminated_at: CardTerminatedAtSchema.exactOptional(),
  product: CardProductSchema.exactOptional(),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: CardLabelSchema.exactOptional(),
  references: CardReferencesSchema.exactOptional(),
  state: CardStateWithTerminatedSchema,
  can_be_unlocked: CardCanBeUnlockedSchema.exactOptional(),
  spend_program: SpendProgramSchema.exactOptional(),
  spending_limits: SpendingLimitsWithUsageSchema.exactOptional(),
  spending_period: CardSpendingPeriodSchema.exactOptional(),
  categories: CardBusinessMerchantCategoriesSchema.exactOptional(),
  merchant_controls: CardMerchantControlsSchema.exactOptional(),
  mcc_controls: MccControlsSchemaSchema.exactOptional(),
  countries: CardCountriesSchema.exactOptional(),
  accounts: CardAccountsSchema,
})

export type CardResponseWithTerminatedSchema = z.infer<typeof CardResponseWithTerminatedSchema>

export const CategorySchema = z
  .object({
    id: z.uuid().meta({ description: 'The ID of the accounting category.' }),
    name: z.string().meta({ description: 'The name of the accounting category.' }),
    code: z.string().meta({ description: 'The code of the accounting category.' }).exactOptional(),
  })
  .meta({
    description:
      'The [accounting category](https://developer.revolut.com/docs/api/business#delete-accounting-category) of the expense split.',
  })

export type CategorySchema = z.infer<typeof CategorySchema>

export const ChargeBearerSchema = z
  .enum(['shared', 'debtor', 'prefer_debtor'])
  .meta({
    description:
      "The party to which any transaction fees are charged if the resulting transaction route has associated fees: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n| **`prefer_debtor`** | Selects the SWIFT **OUR** option when available. If the payment doesn't offer the OUR option, this value is ignored and the default fee handling applies — no error `3287` is returned. |\n\n:::note\nSome transactions with fees might not support forced charge bearer selection.\nIf this is the case, the request will return an error.\nThis does **not** apply to `prefer_debtor`, which falls back to default if `debtor` is not available.\n:::",
  })

export type ChargeBearerSchema = z.infer<typeof ChargeBearerSchema>

export const ProfileTypeSchema = z
  .enum(['personal', 'business'])
  .meta({
    description:
      'The type of the counterparty.\nIndicates whether the recipient is an individual or a company.',
  })

export type ProfileTypeSchema = z.infer<typeof ProfileTypeSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2}$/)
  .meta({
    description:
      "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
  })

export type CountryCodeSchema = z.infer<typeof CountryCodeSchema>

export const CounterpartyAddressSchema = z
  .object({
    street_line1: z
      .string()
      .max(100)
      .meta({ description: 'Street line 1 information.' })
      .exactOptional(),
    street_line2: z
      .string()
      .max(100)
      .meta({ description: 'Street line 2 information.' })
      .exactOptional(),
    region: z
      .string()
      .max(50)
      .meta({
        description: 'The name of the region (state or province), for example, Ontario for Canada.',
      })
      .exactOptional(),
    city: z.string().max(50).meta({ description: 'The name of the city.' }).exactOptional(),
    country: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .meta({
        description:
          'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
      }),
    postcode: z
      .string()
      .max(15)
      .meta({ description: 'The postcode of the counterparty address.' })
      .exactOptional(),
  })
  .meta({ description: "The address of the counterparty's account." })

export type CounterpartyAddressSchema = z.infer<typeof CounterpartyAddressSchema>

export const CounterpartyAccountSchema = z.object({
  id: z.uuid().meta({ description: "The ID of the counterparty's account." }),
  name: z.string().meta({ description: 'The name of the counterparty.' }).exactOptional(),
  bank_country: BankCountryCodeSchema.exactOptional(),
  currency: AccountCurrencySchema,
  type: z.enum(['revolut', 'external']).meta({ description: 'Indicates the type of account.' }),
  account_no: z
    .string()
    .meta({ description: 'The bank account number of the counterparty.' })
    .exactOptional(),
  iban: z
    .string()
    .meta({ description: "The IBAN number of the counterparty's account if applicable." })
    .exactOptional(),
  sort_code: z
    .string()
    .meta({ description: "The sort code of the counterparty's account if applicable." })
    .exactOptional(),
  routing_number: z
    .string()
    .meta({ description: "The routing number of the counterparty's account if applicable." })
    .exactOptional(),
  bic: z
    .string()
    .meta({ description: "The BIC number of the counterparty's account if applicable." })
    .exactOptional(),
  clabe: z
    .string()
    .meta({ description: "The CLABE number of the counterparty's account if applicable." })
    .exactOptional(),
  ifsc: z
    .string()
    .meta({ description: "The IFSC number of the counterparty's account if applicable." })
    .exactOptional(),
  bsb_code: z
    .string()
    .meta({ description: "The BSB number of the counterparty's account if applicable." })
    .exactOptional(),
  route: z
    .enum(['ach', 'fedwire', 'swift'])
    .meta({
      description:
        'Routing method for US/USD transfers. Defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses.',
      examples: ['ach'],
    })
    .exactOptional(),
  bank_number: z
    .string()
    .meta({
      description: 'Brazilian bank identification code (COMPE). Returned for BR counterparties.',
      examples: ['033'],
    })
    .exactOptional(),
  branch_code: z
    .string()
    .meta({
      description: 'Brazilian branch (agência) code. Returned for BR counterparties.',
      examples: ['0001'],
    })
    .exactOptional(),
  account_type: z
    .enum(['checking', 'savings'])
    .meta({
      description:
        'Bank account type. Returned for BR, CO, and CL counterparties. Defaults to `checking` for US ACH transfers.',
      examples: ['checking'],
    })
    .exactOptional(),
  tax_id: z
    .string()
    .max(20)
    .meta({
      description:
        'Tax identification number.\nRouted based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
    })
    .exactOptional(),
  national_id: z
    .string()
    .meta({
      description:
        'National identification number.\nSpecifies Colombian Cédula de Ciudadanía when `bank_country` is `CO` and `profile_type` is `personal`.',
    })
    .exactOptional(),
  phone: z
    .string()
    .max(20)
    .meta({
      description:
        'The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |',
      examples: ['+573001234567'],
    })
    .exactOptional(),
  business_registration_id: z
    .string()
    .max(64)
    .meta({
      description: 'Company registration number. Used for business LK counterparties.',
      examples: ['PV12345'],
    })
    .exactOptional(),
  recipient_charges: z
    .enum(['no', 'expected'])
    .meta({
      description:
        'Indicates the possibility of the recipient charges.\n\n:::warning\nThis field is deprecated and should be disregarded.\nIt is returned for legacy purposes only.\n:::',
      deprecated: true,
    })
    .exactOptional(),
  address: CounterpartyAddressSchema.exactOptional(),
})

export type CounterpartyAccountSchema = z.infer<typeof CounterpartyAccountSchema>

export const CountryCodeCardSchema = z
  .string()
  .regex(/^[A-Z]{2}$/)
  .meta({
    description:
      'The country of the card issuer, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
  })

export type CountryCodeCardSchema = z.infer<typeof CountryCodeCardSchema>

export const CounterpartyCardSchema = z.object({
  id: z.uuid().meta({ description: "The ID of the counterparty's card." }),
  name: z.string().meta({ description: 'The name of the counterparty.' }),
  last_digits: z.string().meta({ description: 'The last four digits of the card number.' }),
  scheme: z.enum(['visa', 'mastercard']).meta({ description: 'The card brand.' }),
  country: CountryCodeCardSchema,
  currency: CurrencySchema,
})

export type CounterpartyCardSchema = z.infer<typeof CounterpartyCardSchema>

export const CounterpartySchema = z.object({
  id: z.uuid().meta({ description: 'The ID of the counterparty.' }),
  name: z.string().meta({ description: 'The name of the counterparty.' }),
  revtag: z
    .string()
    .meta({
      description:
        'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty.',
    })
    .exactOptional(),
  profile_type: ProfileTypeSchema.exactOptional(),
  country: CountryCodeSchema.exactOptional(),
  state: z
    .enum(['created', 'draft', 'deleted'])
    .meta({ description: 'Indicates the state of the counterparty.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the counterparty was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the counterparty was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  accounts: z
    .array(CounterpartyAccountSchema)
    .meta({ description: 'The list of public accounts associated with this counterparty.' })
    .exactOptional(),
  cards: z
    .array(CounterpartyCardSchema)
    .meta({ description: 'The list of cards associated with this counterparty.' })
    .exactOptional(),
})

export type CounterpartySchema = z.infer<typeof CounterpartySchema>

export const CounterpartiesSchema = z.array(CounterpartySchema)

export type CounterpartiesSchema = z.infer<typeof CounterpartiesSchema>

export const CounterpartyErrorParamsSchema = z
  .object({
    counterparty_id: z
      .uuid()
      .meta({
        description:
          'The ID of the Revolut counterparty (i.e. internal counterparty) that already exists.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional parameters related to the error.' })

export type CounterpartyErrorParamsSchema = z.infer<typeof CounterpartyErrorParamsSchema>

export const CounterpartyErrorSchema = z.object({
  code: z.int().meta({ description: 'The error code.' }),
  message: z.string().meta({ description: 'The description of the error.' }),
  params: CounterpartyErrorParamsSchema.exactOptional(),
})

export type CounterpartyErrorSchema = z.infer<typeof CounterpartyErrorSchema>

export const CountryCodeMerchantSchema = z
  .string()
  .regex(/^[A-Z]{2,3}$/)
  .meta({
    description:
      'The bank country of the merchant, provided as an [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\nTypically 3 letters, though in some cases, card networks might provide it as a 2-letter code.',
  })

export type CountryCodeMerchantSchema = z.infer<typeof CountryCodeMerchantSchema>

export const CreateAccountingCategoryRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(60)
      .meta({
        description: 'The full name for the accounting category.',
        examples: ['Work From Home equipment'],
      }),
    code: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The code name for the accounting category.', examples: ['WFH'] }),
    default_tax_rate_id: z
      .uuid()
      .meta({
        description:
          'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
        examples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The accounting category to create.' })

export type CreateAccountingCategoryRequestSchema = z.infer<
  typeof CreateAccountingCategoryRequestSchema
>

export const CounterpartyCountrySchema = z
  .object({
    country: BankCountryCodeSchema,
    currencies: z
      .array(CurrencySchema)
      .meta({ description: 'The currencies available for counterparty creation in this country.' }),
  })
  .meta({ description: 'A supported bank country with its available currencies.' })

export type CounterpartyCountrySchema = z.infer<typeof CounterpartyCountrySchema>

export const CounterpartyCountriesResponseSchema = z
  .object({
    countries: z
      .array(CounterpartyCountrySchema)
      .meta({ description: 'A list of supported bank countries.' }),
  })
  .meta({
    description: 'The response containing supported bank countries and their available currencies.',
  })

export type CounterpartyCountriesResponseSchema = z.infer<
  typeof CounterpartyCountriesResponseSchema
>

export const CounterpartyRequirementsFieldRegexSchema = z
  .object({
    pattern: z.string().meta({ description: 'The regex pattern the field value must match.' }),
    description: z
      .string()
      .meta({ description: 'A human-readable description of the regex constraint.' }),
  })
  .meta({ description: 'Regular expression validation rules.' })

export type CounterpartyRequirementsFieldRegexSchema = z.infer<
  typeof CounterpartyRequirementsFieldRegexSchema
>

export const CounterpartyRequirementsFieldOptionSchema = z
  .object({
    value: z.string().meta({ description: 'The accepted value to be passed to the API.' }),
    default: z
      .boolean()
      .meta({ description: 'Indicates the default option for the field if there is one.' })
      .exactOptional(),
  })
  .meta({ description: 'An allowed value option for the field.' })

export type CounterpartyRequirementsFieldOptionSchema = z.infer<
  typeof CounterpartyRequirementsFieldOptionSchema
>

export const CounterpartyRequirementsFieldSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the field to be provided in the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty) request body. \nMatches the field names in the Create a counterparty endpoint exactly (e.g. `first_name`, `last_name`, `tax_id`, `route`, `account_type`).',
      }),
    required: z
      .boolean()
      .meta({
        description:
          'Indicates whether this field must be provided when creating the counterparty.',
      }),
    regex: CounterpartyRequirementsFieldRegexSchema.exactOptional(),
    options: z
      .array(CounterpartyRequirementsFieldOptionSchema)
      .meta({
        description:
          'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a contextual field and its rules.' })

export type CounterpartyRequirementsFieldSchema = z.infer<
  typeof CounterpartyRequirementsFieldSchema
>

export const CounterpartyRequirementsResponseSchema = z
  .object({
    fields: z
      .array(CounterpartyRequirementsFieldSchema)
      .meta({
        description:
          'A list of applicable and conditionally required fields for the specific counterparty context.',
      }),
  })
  .meta({
    description:
      'The response containing applicable counterparty fields and their validation rules.',
  })

export type CounterpartyRequirementsResponseSchema = z.infer<
  typeof CounterpartyRequirementsResponseSchema
>

export const IndividualNameSchema = z
  .object({
    first_name: z
      .string()
      .meta({ description: 'The first name of the individual counterparty.' })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'The last name of the individual counterparty.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The name of the counterparty, provided when the counterparty is an **individual** (personal account type) and is **not** being added via Revtag.\n\nIf specified, `company_name` and `name` must be empty.',
  })

export type IndividualNameSchema = z.infer<typeof IndividualNameSchema>

export const CreateCounterpartyRequestSchema = z.object({
  profile_type: z
    .enum(['personal', 'business'])
    .meta({
      description:
        'The type of the Revolut profile.\nIndicates whether the counterparty is a personal or business account.\nProvide it when adding a Revolut counterparty via Revtag.',
    })
    .exactOptional(),
  revtag: z
    .string()
    .meta({
      description:
        'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty to add.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        "The name of the counterparty, provided when the counterparty is being added via **Revtag**.\n\nIf specified, `individual_name` and `company_name` must be empty.\n\n:::note\nThe name that you provide must match or closely match the actual name associated with the account that you're trying to add.\nOtherwise, the creation fails and a `404` error is returned.\n:::\n",
    })
    .exactOptional(),
  company_name: z
    .string()
    .meta({
      description:
        'The name of the counterparty, provided when the counterparty is a **company** (business account type) and is **not** being added via Revtag.\n\nIf specified, `individual_name` and `name` must be empty.\n\n:::warning\nThe `company_name` must contain at least 2 letters (not just characters).\nFor example, names like `12` will fail validation because they are two characters but not two letters.\n:::',
    })
    .exactOptional(),
  individual_name: IndividualNameSchema.exactOptional(),
  bank_country: BankCountryCodeSchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  account_no: z
    .string()
    .meta({ description: 'The bank account number of the counterparty.' })
    .exactOptional(),
  iban: z
    .string()
    .meta({
      description:
        "The IBAN number of the counterparty's account. This field is displayed for IBAN countries.",
    })
    .exactOptional(),
  sort_code: z
    .string()
    .meta({
      description:
        "The sort code of the counterparty's account. This field is required for GBP accounts.",
    })
    .exactOptional(),
  routing_number: z
    .string()
    .meta({
      description:
        "The routing number of the counterparty's account. This field is required for USD accounts.",
    })
    .exactOptional(),
  bic: z
    .string()
    .meta({
      description:
        "The BIC number of the counterparty's account. This field is required for non-SEPA IBAN/SWIFT.",
    })
    .exactOptional(),
  clabe: z
    .string()
    .meta({
      description:
        "The CLABE number of the counterparty's account. This field is required for SWIFT MX.",
    })
    .exactOptional(),
  ifsc: z
    .string()
    .meta({
      description:
        "The IFSC number of the counterparty's account. This field is required for INR accounts.",
    })
    .exactOptional(),
  bsb_code: z
    .string()
    .meta({
      description:
        "The BSB number of the counterparty's account. This field is required for AUD accounts.",
    })
    .exactOptional(),
  address: BeneficiaryAddressSchema.exactOptional(),
  route: z
    .enum(['ach', 'fedwire', 'swift'])
    .meta({
      description:
        'Routing method for US USD transfers. When omitted, defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses. \n\nRequired when `bank_country` is `US` and the desired routing method differs from the default.',
      examples: ['ach'],
    })
    .exactOptional(),
  bank_number: z
    .string()
    .length(3)
    .meta({
      description: 'Brazilian bank identification code (COMPE). Required for BR counterparties.',
      examples: ['033'],
    })
    .exactOptional(),
  branch_code: z
    .string()
    .length(4)
    .meta({
      description: 'Brazilian branch (agência) code. Required for BR counterparties.',
      examples: ['0001'],
    })
    .exactOptional(),
  account_type: z
    .enum(['checking', 'savings'])
    .meta({
      description:
        'Bank account type. Defaults to `checking` for US ACH transfers when omitted. \n\nRequired for BR, CO, and CL counterparties.',
      examples: ['checking'],
    })
    .exactOptional(),
  tax_id: z
    .string()
    .max(20)
    .meta({
      description:
        'Tax identification number.\n\nRequired and routed based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
    })
    .exactOptional(),
  national_id: z
    .string()
    .meta({
      description:
        'National identification number. Required  when `bank_country` is `CO` and `profile_type` is `personal`, must specify Colombian Cédula de Ciudadanía.',
    })
    .exactOptional(),
  phone: z
    .string()
    .max(20)
    .meta({
      description:
        "The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n- For internal (Revolut) counterparties: the recipient's Revolut phone number used to look them up.\n- For external counterparties in CO, KR, and LK: the bank account phone number. Required when `bank_country` is `CO`, `KR`, or `LK`.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |",
      examples: ['+573001234567'],
    })
    .exactOptional(),
  business_registration_id: z
    .string()
    .max(64)
    .meta({
      description:
        'Company registration number. Required for business LK counterparties (`profile_type`: `business`).',
      examples: ['PV12345'],
    })
    .exactOptional(),
})

export type CreateCounterpartyRequestSchema = z.infer<typeof CreateCounterpartyRequestSchema>

export const CreateLabelRequestSchema = z.object({
  name: z.string().min(1).max(100).meta({ description: 'The name for the new label.' }),
})

export type CreateLabelRequestSchema = z.infer<typeof CreateLabelRequestSchema>

export const CreateLabelGroupRequestSchema = z.object({
  name: z.string().min(1).max(100).meta({ description: 'The name for the new label group.' }),
  labels: z
    .array(CreateLabelRequestSchema)
    .min(1)
    .max(200)
    .meta({
      description:
        'The labels to create in the new group.\n\nThe maximum number of labels you can create for a new group is 200.\nIf you need to add more, you can add them later by [creating new labels individually](https://developer.revolut.com/docs/api/business#create-label).',
    }),
})

export type CreateLabelGroupRequestSchema = z.infer<typeof CreateLabelGroupRequestSchema>

export const PaymentReceiverSchema = z
  .object({
    counterparty_id: z.uuid().meta({ description: 'The ID of the receiving counterparty.' }),
    account_id: z
      .uuid()
      .meta({
        description:
          "The ID of the receiving counterparty's account. Used for bank transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the account to which you want to send the money.",
      })
      .exactOptional(),
    card_id: z
      .uuid()
      .meta({
        description:
          "The ID of the receiving counterparty's card.\nUsed for card transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the card to which you want to send the money.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The details of the transfer recipient.\n\nIf the counterparty has multiple payment methods available (e.g. 2 accounts, or 1 account and 1 card), you must specify the account (`account_id`) or card (`card_id`) to which you want to transfer the money.',
  })

export type PaymentReceiverSchema = z.infer<typeof PaymentReceiverSchema>

export const TransferReasonCodeSchema = z
  .string()
  .meta({
    description:
      'The reason code for the transaction. Transactions to certain countries and currencies might require you to provide a transfer reason. \nYou can check available reason codes with the [`GET /transfer-reasons` operation](https://developer.revolut.com/docs/api/business#get-transfer-reasons).\n\nIf a transfer reason is not required for the given currency and country, this field is ignored.',
    examples: ['property_rental'],
  })

export type TransferReasonCodeSchema = z.infer<typeof TransferReasonCodeSchema>

export const PaymentRequestSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({
        description:
          'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
      }),
    receiver: PaymentReceiverSchema,
    amount: z.number().positive().meta({ description: 'The amount of the payment.' }),
    currency: CurrencySchema,
    reference: z
      .string()
      .max(255)
      .meta({
        description:
          'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
      }),
    charge_bearer: z
      .enum(['shared', 'debtor'])
      .meta({
        description:
          'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
      })
      .exactOptional(),
    transfer_reason_code: TransferReasonCodeSchema.exactOptional(),
  })
  .meta({ description: 'The details of the draft payment.' })

export type PaymentRequestSchema = z.infer<typeof PaymentRequestSchema>

export const CreatePaymentDraftRequestSchema = z.object({
  title: z
    .string()
    .min(1)
    .max(255)
    .meta({ description: 'The title of the payment draft.' })
    .exactOptional(),
  schedule_for: z.iso
    .date()
    .meta({
      description:
        'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    })
    .exactOptional(),
  payments: z
    .array(PaymentRequestSchema)
    .meta({ description: 'The details of the payment(s) to be made.' }),
})

export type CreatePaymentDraftRequestSchema = z.infer<typeof CreatePaymentDraftRequestSchema>

export const CreatePaymentDraftResponseSchema = z.object({
  id: z.string().meta({ description: 'The ID of the payment draft created.' }),
})

export type CreatePaymentDraftResponseSchema = z.infer<typeof CreatePaymentDraftResponseSchema>

export const CreatePaymentDraftPaymentResponseSchema = z.object({
  id: z.uuid().meta({ description: 'The ID of the payment added to the draft.' }),
})

export type CreatePaymentDraftPaymentResponseSchema = z.infer<
  typeof CreatePaymentDraftPaymentResponseSchema
>

export const PayoutLinkCounterpartyNameSchema = z
  .string()
  .meta({
    description: 'The name of the counterparty provided by the sender.',
    examples: ['John Smith'],
  })

export type PayoutLinkCounterpartyNameSchema = z.infer<typeof PayoutLinkCounterpartyNameSchema>

export const PayoutLinkRequestIdSchema = z
  .string()
  .meta({
    description: 'The ID of the request, provided by the sender.',
    examples: ['5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1'],
  })

export type PayoutLinkRequestIdSchema = z.infer<typeof PayoutLinkRequestIdSchema>

export const PayoutLinkAccountIdSchema = z
  .uuid()
  .meta({
    description: "The ID of the sender's account.",
    examples: ['85f515e4-588f-4496-a6a5-a7615a193e6b'],
  })

export type PayoutLinkAccountIdSchema = z.infer<typeof PayoutLinkAccountIdSchema>

export const PayoutLinkAmountSchema = z
  .number()
  .meta({
    description:
      'The amount of money to be transferred.\n\n:::note\nThe amount must be between £1 and £2,500, or equivalent in the selected currency.\n:::',
    examples: [105.6],
  })

export type PayoutLinkAmountSchema = z.infer<typeof PayoutLinkAmountSchema>

export const PayoutMethodSchema = z
  .enum(['revolut', 'bank_account', 'card'])
  .meta({
    description:
      'The payout method that the recipient can use to claim the payout.\n\n| Value | Description |\n| --- | --- |\n| **`revolut`** | Revolut peer-to-peer (P2P) transfer |\n| **`bank_account`** | External bank transfer |\n| **`card`** | Card transfer <br /> **Note:** <ul><li>This payout method is available in the UK and the EEA. </li><li>This payout method is not available in Sandbox.</li></ul> |',
  })

export type PayoutMethodSchema = z.infer<typeof PayoutMethodSchema>

export const PayoutLinkPayoutMethodsSchema = z
  .array(PayoutMethodSchema)
  .meta({
    description: 'The list of payout methods that the recipient can use to claim the payout.',
    examples: [['revolut', 'bank_account', 'card']],
  })

export type PayoutLinkPayoutMethodsSchema = z.infer<typeof PayoutLinkPayoutMethodsSchema>

export const PayoutLinkExpiryPeriodSchema = z.iso
  .duration()
  .default('P7D')
  .meta({
    description:
      'The period after which the payout link expires if not claimed before, provided in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\n\nThe default and maximum value is 7 days from the link creation.',
    examples: ['P3D'],
  })

export type PayoutLinkExpiryPeriodSchema = z.infer<typeof PayoutLinkExpiryPeriodSchema>

export const CreatePayoutLinkRequestSchema = z.object({
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  save_counterparty: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Indicates whether to save the recipient as your counterparty upon link claim.\nIf `false` then the counterparty will not show up on your counterparties list, for example, when you retrieve your counterparties. \nHowever, you will still be able to retrieve this counterparty by its ID.\n\nIf you don't choose to save the counterparty on link creation, you can do it later from your transactions list in the Business app.",
    })
    .exactOptional(),
  request_id: PayoutLinkRequestIdSchema.meta({
    description:
      'The ID of the request, provided by the sender.\n\n:::warning\nTo ensure that a link payment is not processed multiple times if there are network or system errors, the same `request_id` should be used for requests related to the same link.\n:::',
    examples: ['5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1'],
  }),
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema.meta({ examples: ['GBP'] }),
  reference: z
    .string()
    .min(1)
    .max(100)
    .meta({
      description:
        'The reference for the payout link.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you or the recipient.',
    }),
  payout_methods: PayoutLinkPayoutMethodsSchema.default([
    'revolut',
    'bank_account',
  ]).exactOptional(),
  expiry_period: PayoutLinkExpiryPeriodSchema.exactOptional(),
  transfer_reason_code: TransferReasonCodeSchema.exactOptional(),
})

export type CreatePayoutLinkRequestSchema = z.infer<typeof CreatePayoutLinkRequestSchema>

export const CreateTaxRateRequestSchema = z.intersection(
  AccountingTaxRateSchema,
  z.any().meta({ description: 'The tax rate to create.' }),
)

export type CreateTaxRateRequestSchema = z.infer<typeof CreateTaxRateRequestSchema>

export const UrlSchema = z
  .url()
  .meta({
    description:
      'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
  })

export type UrlSchema = z.infer<typeof UrlSchema>

export const WebhookEventTypeSchema = z
  .enum([
    'TransactionCreated',
    'TransactionStateChanged',
    'PayoutLinkCreated',
    'PayoutLinkStateChanged',
  ])
  .meta({ description: 'The type of the webhook event to subscribe to.' })

export type WebhookEventTypeSchema = z.infer<typeof WebhookEventTypeSchema>

export const CreateWebhookRequestSchema = z.object({
  url: UrlSchema.meta({
    description:
      'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
  }),
  events: z
    .array(WebhookEventTypeSchema)
    .default(['TransactionCreated', 'TransactionStateChanged'])
    .meta({
      description:
        "A list of event types to subscribe to.\nIf you don't provide it, you're automatically subscribed to the [default event types](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks#default-event-types).",
    })
    .exactOptional(),
})

export type CreateWebhookRequestSchema = z.infer<typeof CreateWebhookRequestSchema>

export const DepartmentSchema = z.object({
  id: z.uuid().meta({ description: 'The ID of the department.' }),
  name: z.string().max(100).meta({ description: 'The name of the department.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the department was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the department was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
})

export type DepartmentSchema = z.infer<typeof DepartmentSchema>

export const ErrorSchema = z.object({
  code: z.int().meta({ description: 'The error code.' }),
  message: z.string().meta({ description: 'The description of the error.' }),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const ErrorWithIdSchema = z.object({
  error_id: z
    .string()
    .meta({ description: 'The ID of the specific error instance. Used for traceability.' }),
  code: z.int().meta({ description: 'The error code.' }),
  message: z.string().meta({ description: 'The description of the error.' }),
})

export type ErrorWithIdSchema = z.infer<typeof ErrorWithIdSchema>

export const ErrorWithStatusSchema = z
  .object({
    status: z.int().meta({ description: 'The error code.' }),
    message: z.string().meta({ description: 'The description of the error.' }),
  })
  .meta({ description: 'Error returning a status instead of code.' })

export type ErrorWithStatusSchema = z.infer<typeof ErrorWithStatusSchema>

export const ErrorUnauthorizedSchema = ErrorWithStatusSchema.meta({
  description:
    'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
})

export type ErrorUnauthorizedSchema = z.infer<typeof ErrorUnauthorizedSchema>

export const ErrorUnprocessableEntitySchema = z
  .object({
    code: z.int().meta({ description: 'The error code.' }).exactOptional(),
    message: z.string().meta({ description: 'The description of the error.' }),
  })
  .meta({
    description:
      'Unprocessable entity\n\nReturned, for example, when you try to modify a resource which is not a in state that would allow for modifications, e.g. a card invitation in state `failed`.',
  })

export type ErrorUnprocessableEntitySchema = z.infer<typeof ErrorUnprocessableEntitySchema>

export const ExchangePartFromSchema = z
  .object({
    account_id: z.uuid().meta({ description: 'The ID of the account to sell currency from.' }),
    currency: CurrencySchema,
    amount: z
      .number()
      .meta({
        description: 'The amount of currency.\nSpecify **only** if you want to sell currency.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the currency to exchange from.' })

export type ExchangePartFromSchema = z.infer<typeof ExchangePartFromSchema>

export const ExchangePartToSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'The ID of the account to receive exchanged currency into.' }),
    currency: CurrencySchema,
    amount: z
      .number()
      .meta({
        description: 'The amount of currency.\nSpecify **only** if you want to buy currency.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the currency to exchange to.' })

export type ExchangePartToSchema = z.infer<typeof ExchangePartToSchema>

export const FeeSchema = z.object({
  amount: z.number().meta({ description: 'The fee amount.' }).exactOptional(),
  currency: CurrencySchema.exactOptional(),
})

export type FeeSchema = z.infer<typeof FeeSchema>

export const ExchangeRateResponseSchema = z.object({
  from: AmountWithCurrencySchema.meta({ description: 'The money to sell.' }),
  to: AmountWithCurrencySchema.meta({ description: 'The money to receive.' }),
  rate: z.number().meta({ description: 'The proposed exchange rate.' }),
  fee: FeeSchema.meta({ description: 'The expected fee for the transaction.' }),
  rate_date: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the proposed exchange rate in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
})

export type ExchangeRateResponseSchema = z.infer<typeof ExchangeRateResponseSchema>

export const ExchangeReasonSchema = z.object({
  code: z
    .enum([
      'business_expense_and_claims',
      'fees_and_charges',
      'fund_transfer_and_intracompany_payment',
      'gifts_and_donations',
      'government_services_and_tax',
      'insurance',
      'inventory',
      'investment_dividend_and_interest',
      'loan_and_loan_repayment',
      'marketing',
      'payment_for_goods_and_services',
      'payroll',
      'refund',
      'rental_and_property',
      'sales',
      'service_provider_and_software',
      'travel_and_transportation',
      'utilities',
    ])
    .meta({ description: 'Category code of the reason for the exchange.' }),
  name: z.string().meta({ description: 'Category name of the reason for the exchange.' }),
})

export type ExchangeReasonSchema = z.infer<typeof ExchangeReasonSchema>

export const ExchangeReasonsSchema = z.array(ExchangeReasonSchema).meta({
  description: 'The list of available exchange reasons.',
  examples: [
    [
      { code: 'business_expense_and_claims', name: 'Business expense and claims' },
      { code: 'fees_and_charges', name: 'Fees and charges' },
      {
        code: 'fund_transfer_and_intracompany_payment',
        name: 'Fund transfer and intracompany payment',
      },
      { code: 'gifts_and_donations', name: 'Gifts and donations' },
      { code: 'government_services_and_tax', name: 'Government services and tax' },
      { code: 'insurance', name: 'Insurance' },
      { code: 'inventory', name: 'Inventory' },
      { code: 'investment_dividend_and_interest', name: 'Investment, dividend and interest' },
      { code: 'loan_and_loan_repayment', name: 'Loan and loan repayment' },
      { code: 'marketing', name: 'Marketing' },
      { code: 'payment_for_goods_and_services', name: 'Payment for goods and services' },
      { code: 'payroll', name: 'Payroll' },
      { code: 'refund', name: 'Refund' },
      { code: 'rental_and_property', name: 'Rental and property' },
      { code: 'sales', name: 'Sales' },
      { code: 'service_provider_and_software', name: 'Service provider and software' },
      { code: 'travel_and_transportation', name: 'Travel and transportation' },
      { code: 'utilities', name: 'Utilities' },
    ],
  ],
})

export type ExchangeReasonsSchema = z.infer<typeof ExchangeReasonsSchema>

export const ExchangeReasonCodeSchema = z
  .string()
  .meta({
    description:
      'The reason code for the exchange.\nDepending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. \nYou can check available reason codes with the [`GET /exchange-reasons` operation](https://developer.revolut.com/docs/api/business#get-exchange-reasons).\n\nIf an exchange reason is not required, this field is ignored.',
    examples: ['fund_transfer_and_intracompany_payment'],
  })

export type ExchangeReasonCodeSchema = z.infer<typeof ExchangeReasonCodeSchema>

export const ExchangeRequestSchema = z
  .object({
    from: ExchangePartFromSchema,
    to: ExchangePartToSchema,
    reference: z
      .string()
      .meta({
        description:
          'The reference for the exchange transaction, provided by you.\nIt helps you to identify the transaction if you want to look it up later.',
      })
      .exactOptional(),
    request_id: z
      .string()
      .max(40)
      .meta({
        description:
          'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that an exchange transaction is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transaction.\n:::',
      }),
    exchange_reason_code: ExchangeReasonCodeSchema.exactOptional(),
  })
  .meta({ description: 'The exchange information.' })

export type ExchangeRequestSchema = z.infer<typeof ExchangeRequestSchema>

export const TransactionStateSchema = z
  .enum(['created', 'pending', 'completed', 'declined', 'failed', 'reverted'])
  .meta({
    description:
      "Indicates the transaction state.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The transaction has been created and is either processed asynchronously or scheduled for a later time. |\n| **`pending`** | The transaction is pending until it's being processed. If the transfer is made between Revolut accounts, this state is skipped and the transaction is executed instantly. |\n| **`completed`** | The transaction was successful. |\n| **`declined`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, insufficient account balance, wrong receiver information, etc. |\n| **`failed`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc. |\n| **`reverted`** | The transaction was reverted. This can happen for a variety of reasons, for example, the receiver being inaccessible. |",
  })

export type TransactionStateSchema = z.infer<typeof TransactionStateSchema>

export const ExchangeResponseSchema = z.object({
  id: z.uuid().meta({ description: 'The ID of the created transaction.' }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of the transaction. For money exchange, it is `exchange`.' })
    .exactOptional(),
  reason_code: z
    .string()
    .meta({
      description:
        'The reason why the transaction was failed or declined.\n\nPresent only when the `state` parameter of the transaction is `declined` or `failed`.',
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    })
    .exactOptional(),
  completed_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    })
    .exactOptional(),
  state: TransactionStateSchema.exactOptional(),
})

export type ExchangeResponseSchema = z.infer<typeof ExchangeResponseSchema>

export const ExpenseStateSchema = z
  .enum([
    'missing_info',
    'awaiting_review',
    'rejected',
    'pending_reimbursement',
    'refund_requested',
    'refunded',
    'approved',
    'reverted',
  ])
  .meta({
    description:
      "Indicates the state of the expense.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`missing_info`** | The expense is missing some required information. This is the initial state of the expense when it's first created. Once the missing information is provided, the expense is ready to be submitted. |\n| **`awaiting_review`** | The expense is awaiting approval before it can be completed. The approver can approve, reject, or request repayment for the expense. It is also possible for the submitter to undo the submission at this stage. |\n| **`rejected`** | The expense has been rejected by the approver. The expense submitter (typically, the payer) should fix the issue that was the reason for the rejection and resubmit the expense. |\n| **`pending_reimbursement`** | The reimbursement request has been approved, and the expense is awaiting reimbursement. This state is possible for reimbursements (transaction type = `External`). |\n| **`refund_requested`** | The expense has been rejected and repayment has been requested.* This state is possible for card transactions. It indicates that following the review, the approver rejected the expense and requested that it be paid back to the business account. This can happen, for example, if an employee accidentally makes a personal purchase with their business card. Once the money has been returned, the **admin** can mark this expense as repaid. |\n| **`refunded`** | The expense has been repaid.* This state indicates that the admin has marked the expense as repaid. |\n| **`approved`** | The expense has been approved and is now completed.* |\n| **`reverted`** | The expense has been reverted. This status indicates that the transaction related to the expense has been reverted. In such a case, the expense status is automatically set to `reverted`, and the expense is completed. This can happen, for example, when the transaction has been reverted by the merchant. |\n\n_*Additionally, if an admin has previously approved the expense, marked it as repaid/completed, or requested repayment, they can revert their decision.\nIn such a case, the expense goes back to the initial `missing_info` state._\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses#expense-state).",
  })

export type ExpenseStateSchema = z.infer<typeof ExpenseStateSchema>

export const ExpenseTransactionTypeSchema = z
  .enum([
    'atm',
    'card_payment',
    'fee',
    'transfer',
    'external',
    'mileage_reimbursement',
    'rev_payment',
  ])
  .meta({
    description:
      'The type of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense.',
  })

export type ExpenseTransactionTypeSchema = z.infer<typeof ExpenseTransactionTypeSchema>

export const LabelGroupSchema = z
  .array(z.string().meta({ description: 'The name of the selected label.', examples: ['HR'] }))
  .length(1)
  .meta({
    description:
      'A label group with the selected label from that group.\n\nFor example, you might have a label group called **Department**, and the label you select from that group might be **HR**: `"Department": [ "HR" ]`.',
    examples: [['HR']],
  })

export type LabelGroupSchema = z.infer<typeof LabelGroupSchema>

export const TaxRateSchema = z
  .object({
    id: z.uuid().meta({ description: 'The ID of the tax rate.' }),
    name: z.string().min(1).max(20).meta({ description: 'The name of the tax.' }),
    percentage: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The [tax rate](https://developer.revolut.com/docs/api/business#delete-tax-rate) applied to the expense split.',
  })

export type TaxRateSchema = z.infer<typeof TaxRateSchema>

export const ExpenseSplitSchema = z.object({
  amount: z
    .object({ amount: AmountSchema.exactOptional(), currency: CurrencySchema.exactOptional() })
    .meta({ description: 'The original amount of the expense split.' }),
  category: CategorySchema,
  labels: z
    .record(z.string(), LabelGroupSchema)
    .meta({
      description:
        ':::note\nThis field replaces the expense-level `labels` field, which is now deprecated.\nDuring the deprecation period, the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the first label from the first split.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) assigned to the split, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\nEach split can have a different set of labels.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) when the split has no labels.',
      examples: [{ 'Office supplies': ['Photocopying'] }],
    }),
  tax_rate: TaxRateSchema,
})

export type ExpenseSplitSchema = z.infer<typeof ExpenseSplitSchema>

export const ExpenseSchema = z.object({
  id: z.uuid().meta({ description: 'The ID of the expense.' }),
  state: ExpenseStateSchema,
  transaction_type: ExpenseTransactionTypeSchema,
  description: z.string().meta({ description: 'The description of the expense.' }).exactOptional(),
  submitted_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the expense was submitted in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    })
    .exactOptional(),
  completed_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the expense was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    })
    .exactOptional(),
  payer: z
    .string()
    .meta({
      description:
        'The name of the [team member](https://developer.revolut.com/docs/api/business#delete-team-member) who made the transaction, refund request, or ATM withdrawal, or the name of the business if the related transaction is of type `fee`.',
    })
    .exactOptional(),
  merchant: z.string().meta({ description: 'The name of the merchant.' }).exactOptional(),
  transaction_id: z
    .uuid()
    .meta({
      description:
        'The ID of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense. Not available for transactions of type `external`.',
    })
    .exactOptional(),
  expense_date: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "The expense data depends on the type of the expense and whether it has been completed.\n\nTypically, it's the date and time of the expense [transaction](https://developer.revolut.com/docs/api/business#get-transaction) in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n- If the transaction related to the expense is completed, it is the date and time of its completion ([`completed_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n- Otherwise, it is the date and time of its creation ([`created_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n\nFor reimbursements, it's the payment date provided in the reimbursement request.",
    }),
  labels: z
    .record(z.string(), LabelGroupSchema)
    .meta({
      description:
        ':::warning [Deprecated]\nThis field is deprecated.\nLabels are now assigned per split and returned in `splits[].labels`.\nDuring the deprecation period, this field is still returned for backwards compatibility, and the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the label from the first split.\nThis field will be removed in a future release.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) added to the expense, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) if no label is assigned.',
      examples: [{ 'Office supplies': ['Photocopying'], Department: ['HR'] }],
      deprecated: true,
    }),
  splits: z
    .array(ExpenseSplitSchema)
    .meta({
      description:
        'The splits of the expense.\n\nA single expense can be divided into multiple parts (splits), for example, to allocate different portions of the expense to different categories.',
    }),
  receipt_ids: z
    .array(z.uuid())
    .meta({ description: 'The IDs of the receipts related to the expense.' }),
  spent_amount: z
    .object({ amount: AmountSchema, currency: CurrencySchema })
    .meta({
      description:
        'The expense amount in billed currency.\n\nIf the expense involves FX, this currency can differ from the currency of the splits.',
    }),
})

export type ExpenseSchema = z.infer<typeof ExpenseSchema>

export const ExpensesSchema = z.array(ExpenseSchema)

export type ExpensesSchema = z.infer<typeof ExpensesSchema>

export const IndicativeQuoteEstimatedArrivalSchema = z
  .object({
    date: z.iso
      .date()
      .meta({
        description:
          'The estimated arrival date provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    speed: z
      .enum(['instant', 'in_seconds', 'today', 'tomorrow', 'by_date'])
      .meta({
        description:
          'The expected speed of the transfer.\n\nPossible values are:\n| Value | Description |\n| --- | --- |\n| **`instant`** | The funds are expected to reach the recipient **immediately** after the transfer is created. |\n| **`in_seconds`** | The funds are expected to reach the recipient **within 5 minutes** after the transfer is created. |\n| **`today`** | The funds are expected to reach the recipient by the end of the **same day** the transfer is created. |\n| **`tomorrow`** | The funds are expected to reach the recipient by the end of the **day after** the transfer is created. |\n| **`by_date`** | The funds are expected to reach the recipient by the end of the **day specified** in the `date` parameter. |',
      }),
  })
  .meta({
    description:
      'Estimated time and speed of funds arrival in relation to the current date and time.\nPresent if such information is available.',
  })

export type IndicativeQuoteEstimatedArrivalSchema = z.infer<
  typeof IndicativeQuoteEstimatedArrivalSchema
>

export const SimpleFeeSchema = z
  .object({
    amount: z.number().meta({ description: 'Fee amount in major units.' }),
    currency: CurrencySchema,
  })
  .meta({ description: 'A specific fee component.' })

export type SimpleFeeSchema = z.infer<typeof SimpleFeeSchema>

export const IndicativeQuoteFeeBreakdownSchema = z
  .object({
    transfer_fee: SimpleFeeSchema.exactOptional(),
    exchange_fee: SimpleFeeSchema.exactOptional(),
  })
  .meta({
    description:
      'Breakdown of transfer and exchange fees.\n\nWhen the total `fee` is zero, this field is omitted from the response.',
  })

export type IndicativeQuoteFeeBreakdownSchema = z.infer<typeof IndicativeQuoteFeeBreakdownSchema>

export const IndicativeQuoteFeeSchema = z
  .object({
    amount: z.number().meta({ description: 'Fee amount in major units.' }),
    currency: CurrencySchema,
    breakdown: IndicativeQuoteFeeBreakdownSchema.exactOptional(),
  })
  .meta({ description: 'Details of the total fee for the transfer.' })

export type IndicativeQuoteFeeSchema = z.infer<typeof IndicativeQuoteFeeSchema>

export const IndicativeQuoteRequestSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'The ID of the account from which the transfer will be made.' }),
    receiver: PaymentReceiverSchema,
    amount: z.number().meta({ description: 'The transfer amount in major units.' }),
    currency: CurrencySchema,
    charge_bearer: ChargeBearerSchema.exactOptional(),
    transfer_reason_code: TransferReasonCodeSchema.exactOptional(),
    exchange_reason_code: ExchangeReasonCodeSchema.exactOptional(),
  })
  .meta({ description: 'The request details for an indicative quote.' })

export type IndicativeQuoteRequestSchema = z.infer<typeof IndicativeQuoteRequestSchema>

export const MoneySchema = z
  .object({
    amount: z.number().meta({ description: 'Amount in major units.' }),
    currency: CurrencySchema,
  })
  .meta({ description: 'A monetary amount and its associated currency.' })

export type MoneySchema = z.infer<typeof MoneySchema>

export const IndicativeQuoteResponseSchema = z
  .object({
    amount: MoneySchema.meta({
      description: 'Amount the recipient receives before fees are deducted, in major units.',
    }),
    fee: IndicativeQuoteFeeSchema.meta({
      description: 'Total fee for the transfer (in source or target currency).',
    }),
    estimated_total: MoneySchema.meta({
      description: "Total amount of money which will be charged on the sender's account.",
    }),
    estimated_exchange_rate: z
      .string()
      .meta({
        description:
          'Exchange rate for the transfer.\n\nFor same-currency transfers, this field is omitted from the response.',
      })
      .exactOptional(),
    estimated_amount_after_exchange: MoneySchema.meta({
      description:
        "Amount of the money converted to the sender's currency.\n\nFor same-currency transfers, this field is omitted from the response.",
    }).exactOptional(),
    estimated_arrival: IndicativeQuoteEstimatedArrivalSchema.exactOptional(),
    warnings: z
      .array(z.literal('volatile_fx_rate'))
      .meta({
        description:
          'Potential warnings regarding the quote:\n\n| Value | Description |\n| --- | --- |\n| **`volatile_fx_rate`** | Returned when the specified FX rate is volatile. |',
      })
      .exactOptional(),
  })
  .meta({ description: 'The expected processing attributes for a potential transfer.' })

export type IndicativeQuoteResponseSchema = z.infer<typeof IndicativeQuoteResponseSchema>

export const LabelGroupResponseSchema = z.object({
  id: z.uuid().meta({ description: 'The unique ID of the label group.', readOnly: true }),
  name: z.string().min(1).max(100).meta({ description: 'The name of the label group.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the label group was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the label group was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
})

export type LabelGroupResponseSchema = z.infer<typeof LabelGroupResponseSchema>

export const LabelResponseSchema = z.object({
  id: z.uuid().meta({ description: 'The unique ID of the label.', readOnly: true }),
  name: z.string().min(1).max(100).meta({ description: 'The name of the label.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the label was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the label was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
})

export type LabelResponseSchema = z.infer<typeof LabelResponseSchema>

export const PaymentStateSchema = z
  .enum([
    'CREATED',
    'PENDING',
    'COMPLETED',
    'REVERTED',
    'DECLINED',
    'CANCELLED',
    'FAILED',
    'DELETED',
  ])
  .meta({ description: 'Indicates the state of the transaction.' })

export type PaymentStateSchema = z.infer<typeof PaymentStateSchema>

export const PaymentInfoSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'The ID of the payment.\n\nDo not confuse it with the [payment draft ID](https://developer.revolut.com/docs/api/business#get-payment-drafts#response) or [transaction ID](https://developer.revolut.com/docs/api/business#get-transaction).',
      }),
    amount: AmountWithCurrencySchema,
    currency: CurrencySchema.exactOptional(),
    account_id: z.uuid().meta({ description: 'The ID of the account to pay from.' }),
    receiver: PaymentReceiverSchema.exactOptional(),
    state: PaymentStateSchema,
    reason: z.string().meta({ description: 'The reason for the current state.' }).exactOptional(),
    error_message: z
      .string()
      .meta({ description: 'The description of the error message.' })
      .exactOptional(),
    current_charge_options: z
      .object({
        from: AmountWithCurrencySchema,
        to: AmountWithCurrencySchema,
        rate: z.string().exactOptional(),
        fee: AmountWithCurrencySchema.exactOptional(),
      })
      .meta({ description: 'The explanation of conversion process.' }),
    reference: z
      .string()
      .meta({ description: 'The description of the transaction.' })
      .exactOptional(),
    transfer_reason_code: TransferReasonCodeSchema.exactOptional(),
  })
  .meta({ description: 'The details of the payment draft.' })

export type PaymentInfoSchema = z.infer<typeof PaymentInfoSchema>

export const PaymentDraftResponseSchema = z.object({
  scheduled_for: z.iso
    .date()
    .meta({
      description:
        'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'The title of the payment draft.' }).exactOptional(),
  payments: z.array(PaymentInfoSchema).meta({ description: 'The list of payments in the bulk.' }),
  source: z
    .enum(['api', 'integration', 'email', 'business_app'])
    .meta({ description: 'The source from which the payment draft was created.' })
    .exactOptional(),
})

export type PaymentDraftResponseSchema = z.infer<typeof PaymentDraftResponseSchema>

export const PageTokenSchema = z
  .string()
  .meta({
    description:
      'Cursor for the next page. \nUsed for pagination when the total number of results exceeds the maximum number per page.\n\nTo get the next page of results, make a new request and set `page_token` to the `next_page_token` value returned in the previous response.\nOmit this parameter to fetch the first page.\n:::note\nIf there are no more results to fetch, `next_page_token` is not returned in the response.\n:::',
    examples: [
      'MjAyNi0wMS0wMVQwOToxMzoxNS40MDZaN2RhNTFjZGY0LTZiYjctNDRkNi04OWU1LTc2OWEzZGYxZDc5ZA',
    ],
  })

export type PageTokenSchema = z.infer<typeof PageTokenSchema>

export const PaymentOrderInfoSchema = z
  .object({
    id: z.uuid().meta({ description: 'The ID of the payment draft.' }),
    scheduled_for: z.iso
      .date()
      .meta({
        description:
          'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the payment draft.' }).exactOptional(),
    payments_count: z.int().meta({ description: 'The number of payments in the payment draft.' }),
    source: z
      .enum(['api', 'integration', 'email', 'business_app'])
      .meta({ description: 'The source from which the payment draft was created.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of payments.' })

export type PaymentOrderInfoSchema = z.infer<typeof PaymentOrderInfoSchema>

export const PaymentDraftsResponseSchema = z.object({
  payment_orders: z
    .array(PaymentOrderInfoSchema)
    .meta({ description: "The list of payment drafts that haven't been sent for processing." }),
})

export type PaymentDraftsResponseSchema = z.infer<typeof PaymentDraftsResponseSchema>

export const PaymentRequirementsRequestSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'The ID of the account from which the transfer will be made.' }),
    receiver: PaymentReceiverSchema,
  })
  .meta({ description: 'The request details to evaluate payment requirements.' })

export type PaymentRequirementsRequestSchema = z.infer<typeof PaymentRequirementsRequestSchema>

export const PaymentRequirementsFieldRegexSchema = z
  .object({
    pattern: z.string().meta({ description: 'The regex pattern the field value must match.' }),
    description: z
      .string()
      .meta({ description: 'A human-readable description of the regex constraint.' }),
  })
  .meta({ description: 'Regular expression validation rules.' })

export type PaymentRequirementsFieldRegexSchema = z.infer<
  typeof PaymentRequirementsFieldRegexSchema
>

export const PaymentRequirementsFieldValidationSchema = z
  .object({
    min_length: z
      .int()
      .meta({ description: 'The minimum allowed character length for the field value.' })
      .exactOptional(),
    max_length: z
      .int()
      .meta({ description: 'The maximum allowed character length for the field value.' })
      .exactOptional(),
    regex: PaymentRequirementsFieldRegexSchema.exactOptional(),
  })
  .meta({ description: 'Validation rules applied to the field.' })

export type PaymentRequirementsFieldValidationSchema = z.infer<
  typeof PaymentRequirementsFieldValidationSchema
>

export const PaymentRequirementsFieldOptionSchema = z
  .object({
    value: z.string().meta({ description: 'The accepted value to be passed to the API.' }),
    default: z
      .boolean()
      .meta({ description: 'Indicates the default option for the field if there is one.' })
      .exactOptional(),
  })
  .meta({ description: 'An allowed value option for the field.' })

export type PaymentRequirementsFieldOptionSchema = z.infer<
  typeof PaymentRequirementsFieldOptionSchema
>

export const PaymentRequirementsFieldSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the field to be provided in the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.\nMatches the field names in the `/pay` endpoint exactly.\n\nE.g. `reference`, `charge_bearer`, `transfer_reason_code`, `exchange_reason_code`, `fiscal_code`.\n\nUniversally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response.\nFor field descriptions, see the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.',
      }),
    required: z
      .boolean()
      .meta({
        description: 'Indicates whether this field must be provided for the given transfer.',
      }),
    validation: PaymentRequirementsFieldValidationSchema.exactOptional(),
    options: z
      .array(PaymentRequirementsFieldOptionSchema)
      .meta({
        description:
          'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a contextual field and its rules.' })

export type PaymentRequirementsFieldSchema = z.infer<typeof PaymentRequirementsFieldSchema>

export const PaymentRequirementsResponseSchema = z
  .object({
    fields: z
      .array(PaymentRequirementsFieldSchema)
      .meta({
        description:
          'A list of applicable and conditionally required fields for the specific payment context.',
      }),
  })
  .meta({
    description: 'The response containing applicable payment fields and their validation rules.',
  })

export type PaymentRequirementsResponseSchema = z.infer<typeof PaymentRequirementsResponseSchema>

export const PayoutLinkStateSchema = z
  .enum([
    'created',
    'failed',
    'awaiting',
    'active',
    'expired',
    'cancelled',
    'processing',
    'processed',
  ])
  .meta({
    description:
      "The state that the payout link is in.\nPossible states are:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The payout link has been created, but the amount has not yet been [blocked](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links#sender-link-generation). |\n| **`failed`** | The payout link couldn't be generated due to a failure during transaction booking. |\n| **`awaiting`** | The payout link is awaiting approval. |\n| **`active`** | The payout link can be redeemed. |\n| **`expired`** | The payout link cannot be redeemed because it wasn't claimed before its expiry date. |\n| **`cancelled`** | The payout link cannot be redeemed because it was cancelled. |\n| **`processing`** | The payout link has been redeemed and is being processed. |\n| **`processed`** | The payout link has been redeemed and the money has been transferred to the recipient. |",
  })

export type PayoutLinkStateSchema = z.infer<typeof PayoutLinkStateSchema>

export const PayoutLinkExpiryDateSchema = z.iso
  .datetime({ offset: true })
  .default('now + 7 days')
  .meta({
    description:
      "The date and time after which the payout link expires in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\nIf the recipient doesn't claim the money before then, the payout link expires and is no longer available.\n\nThe default and maximum value is the date and time of creating the link + 7 days.",
    examples: ['2023‐07‐20T15:09:24Z'],
  })

export type PayoutLinkExpiryDateSchema = z.infer<typeof PayoutLinkExpiryDateSchema>

export const PayoutLinkReferenceSchema = z
  .string()
  .meta({
    description: 'The reference for the payout transaction, provided by the sender.',
    examples: ['Rent'],
  })

export type PayoutLinkReferenceSchema = z.infer<typeof PayoutLinkReferenceSchema>

export const PayoutLinkInitialPropsSchema = z.object({
  id: z.uuid().meta({ description: 'The ID of the payout link.' }),
  state: PayoutLinkStateSchema,
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the payout link was created in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the payout link was last updated in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
    }),
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  save_counterparty: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Indicates whether you chose to save the recipient as your counterparty upon link claim. \nIf `false` then the counterparty will not show up on your counterparties list, for example, when you [retrieve your counterparties](https://developer.revolut.com/docs/api/business#get-counterparties). \nHowever, you can still [retrieve this counterparty by its ID](https://developer.revolut.com/docs/api/business#get-counterparty).\n\nIf you didn't choose to save the counterparty on link creation, you can still do it from your transactions list in the Business app.",
    }),
  request_id: PayoutLinkRequestIdSchema,
  expiry_date: PayoutLinkExpiryDateSchema.exactOptional(),
  payout_methods: PayoutLinkPayoutMethodsSchema,
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema,
  url: z
    .url()
    .meta({ description: 'The URL of the payout link. Returned only for active payout links.' })
    .exactOptional(),
  reference: PayoutLinkReferenceSchema,
  transfer_reason_code: TransferReasonCodeSchema.exactOptional(),
})

export type PayoutLinkInitialPropsSchema = z.infer<typeof PayoutLinkInitialPropsSchema>

export const PayoutLinkAdditionalPropsSchema = z.object({
  counterparty_id: z
    .uuid()
    .meta({
      description:
        "The ID of the counterparty created based on the recipient's details. \n\n:::note\nBy default, the newly created counterparty is hidden from your counterparties list. \n\nTo automatically save it when the link is claimed, pass the `save_counterparty` parameter set to `true`. \n\nAlternatively, you can add the recipient to your counterparties later from the list of transactions in the Business app.\n:::",
    })
    .exactOptional(),
  transaction_id: z
    .uuid()
    .meta({
      description:
        'The ID of the created transaction. Returned only if the payout has been claimed.',
    })
    .exactOptional(),
  cancellation_reason: z
    .literal('too_many_name_check_attempts')
    .meta({ description: 'The reason for which the payout link was cancelled.', readOnly: true })
    .exactOptional(),
})

export type PayoutLinkAdditionalPropsSchema = z.infer<typeof PayoutLinkAdditionalPropsSchema>

export const PayoutLinkSchema = z.intersection(
  PayoutLinkInitialPropsSchema,
  PayoutLinkAdditionalPropsSchema,
)

export type PayoutLinkSchema = z.infer<typeof PayoutLinkSchema>

export const PayoutLinksSchema = z
  .array(PayoutLinkSchema)
  .meta({ description: 'A list of payout links' })

export type PayoutLinksSchema = z.infer<typeof PayoutLinksSchema>

export const ResourceCreatedResponseSchema = z
  .object({ id: z.uuid().meta({ description: 'The ID of the created resource.' }).exactOptional() })
  .meta({ description: 'Successfully created resource.' })

export type ResourceCreatedResponseSchema = z.infer<typeof ResourceCreatedResponseSchema>

export const RoleSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the role. This can be a UUID or other default role such as `OWNER`.',
    }),
  name: z.string().meta({ description: 'The name of the role.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the role was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the role was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
})

export type RoleSchema = z.infer<typeof RoleSchema>

export const TaxRateResponseSchema = z.object({
  id: z.uuid().meta({ description: 'The unique ID of the tax rate.', readOnly: true }),
  name: z.string().min(1).max(20).meta({ description: 'The name of the tax.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the tax rate was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the tax rate was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  percentage: z
    .number()
    .min(-100)
    .max(100)
    .meta({
      description:
        'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.\n\n:::note\nYou cannot create negative tax rates manually. \nHowever, negative tax rates might be synced from your accounting software, if integrated. \n:::',
    })
    .exactOptional(),
})

export type TaxRateResponseSchema = z.infer<typeof TaxRateResponseSchema>

export const TeamMemberStateSchema = z
  .enum(['created', 'confirmed', 'waiting', 'active', 'locked', 'disabled'])
  .meta({ description: 'The state that the team member is in.' })

export type TeamMemberStateSchema = z.infer<typeof TeamMemberStateSchema>

export const TeamMemberSchema = z.object({
  id: z.uuid().meta({ description: 'The ID of the team member.' }),
  email: z.email().meta({ description: 'The email of the team member.' }),
  first_name: z.string().meta({ description: "The team member's first name." }).exactOptional(),
  last_name: z.string().meta({ description: "The team member's last name." }).exactOptional(),
  state: TeamMemberStateSchema,
  role_id: z
    .string()
    .meta({
      description:
        "The ID of the team member's [role](https://developer.revolut.com/docs/api/business#get-roles). This can be a UUID or other default role such as `Owner`.",
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the team member was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the team member was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  department_id: z
    .uuid()
    .meta({
      description:
        'The ID of the [department](https://developer.revolut.com/docs/api/business#get-departments) the team member is assigned to.',
    })
    .exactOptional(),
  manager_id: z
    .uuid()
    .meta({ description: "The ID of the team member's manager." })
    .exactOptional(),
})

export type TeamMemberSchema = z.infer<typeof TeamMemberSchema>

export const TransactionTypeSchema = z
  .enum([
    'atm',
    'card_payment',
    'card_refund',
    'card_chargeback',
    'card_credit',
    'charge',
    'charge_refund',
    'exchange',
    'transfer',
    'loan',
    'fee',
    'refund',
    'topup',
    'topup_return',
    'tax',
    'tax_refund',
    'rev_payment',
  ])
  .meta({ description: 'Indicates the transaction type.' })

export type TransactionTypeSchema = z.infer<typeof TransactionTypeSchema>

export const TransactionMerchantSchema = z
  .object({
    id: z.uuid().meta({ description: 'The ID of the merchant.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the merchant. If `full_name` is available and merchant mapping applies, this is the cleaned, mapped name.',
        examples: ['Acme Corp.'],
      })
      .exactOptional(),
    full_name: z
      .string()
      .meta({
        description: 'The original merchant name supplied by the card network.',
        examples: ['ACME*1234MN1HA2'],
      })
      .exactOptional(),
    city: z.string().meta({ description: 'The city of the merchant.' }).exactOptional(),
    category_code: z
      .string()
      .meta({ description: 'The category code of the merchant.' })
      .exactOptional(),
    country: CountryCodeMerchantSchema.exactOptional(),
  })
  .meta({ description: 'The information about the merchant (only for card transactions).' })

export type TransactionMerchantSchema = z.infer<typeof TransactionMerchantSchema>

export const TransactionCounterpartyAccountTypeSchema = z
  .enum(['self', 'revolut', 'external'])
  .meta({ description: 'Indicates the type of the account.' })

export type TransactionCounterpartyAccountTypeSchema = z.infer<
  typeof TransactionCounterpartyAccountTypeSchema
>

export const TransactionCounterpartySchema = z.object({
  account_id: z.uuid().meta({ description: 'The ID of the counterparty account.' }).exactOptional(),
  account_type: TransactionCounterpartyAccountTypeSchema,
  id: z.uuid().meta({ description: 'The ID of the counterparty.' }).exactOptional(),
})

export type TransactionCounterpartySchema = z.infer<typeof TransactionCounterpartySchema>

export const TransactionLegSchema = z
  .object({
    leg_id: z.uuid().meta({ description: 'The ID of the leg.' }),
    amount: z.number().meta({ description: 'The amount of the transaction.' }),
    fee: z.number().meta({ description: 'The amount of the transaction fee.' }).exactOptional(),
    currency: CurrencySchema,
    bill_amount: z
      .number()
      .meta({ description: 'The billing amount for cross-currency payments.' })
      .exactOptional(),
    bill_currency: CurrencySchema.exactOptional(),
    account_id: z
      .uuid()
      .meta({ description: 'The ID of the account that the transaction is associated with.' }),
    counterparty: TransactionCounterpartySchema.exactOptional(),
    description: z.string().meta({ description: 'The transaction leg purpose.' }).exactOptional(),
    balance: z
      .number()
      .meta({
        description: 'The total balance of the account that the transaction is associated with.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the BGP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
  })

export type TransactionLegSchema = z.infer<typeof TransactionLegSchema>

export const TransactionCardSchema = z
  .object({
    id: z.uuid().meta({ description: 'The ID of the card.' }).exactOptional(),
    card_number: z.string().meta({ description: 'The masked card number.' }).exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'The first name of the cardholder.' })
      .exactOptional(),
    last_name: z.string().meta({ description: 'The last name of the cardholder.' }).exactOptional(),
    phone: z
      .string()
      .meta({
        description:
          'The phone number of the cardholder in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
      })
      .exactOptional(),
    references: z
      .array(CardReferenceSchema)
      .min(1)
      .max(5)
      .meta({
        description:
          'Card references ([`references`](https://developer.revolut.com/docs/api/business#get-card#response)).\n\n:::note\nThese are the references that were assigned to the card at the time the transaction was made.\nAny [update](https://developer.revolut.com/docs/api/business#update-card-references) to card references does not affect existing transactions.\n:::',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the card associated with the transaction.' })

export type TransactionCardSchema = z.infer<typeof TransactionCardSchema>

export const TransactionSchema = z.object({
  id: z.string().meta({ description: 'The ID of the transaction.' }),
  type: TransactionTypeSchema,
  request_id: z
    .string()
    .meta({ description: 'The request ID that you provided previously.' })
    .exactOptional(),
  state: TransactionStateSchema,
  reason_code: z
    .string()
    .meta({
      description: 'The reason code when the transaction `state` is `declined` or `failed`.',
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the transaction was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  completed_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \nThis is required when the transaction `state` is `completed`.',
    })
    .exactOptional(),
  scheduled_for: z.iso
    .date()
    .meta({
      description:
        'The scheduled date of the payment, if applicable.\nProvided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    })
    .exactOptional(),
  related_transaction_id: z
    .uuid()
    .meta({
      description:
        'The ID of the original transaction to which this transaction is related. \nReturned, for example, when this transaction is a refund of the related transaction, or for transactions related to cashback.',
    })
    .exactOptional(),
  merchant: TransactionMerchantSchema.exactOptional(),
  reference: z.string().meta({ description: 'The payment reference.' }).exactOptional(),
  legs: z
    .array(TransactionLegSchema)
    .meta({
      description:
        'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the GBP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
    }),
  card: TransactionCardSchema.exactOptional(),
  auth_code: z
    .string()
    .meta({
      description:
        'The authorization code from the card network.\nReturned for card transactions when the authorization code is available.',
    })
    .exactOptional(),
})

export type TransactionSchema = z.infer<typeof TransactionSchema>

export const TransactionsSchema = z.array(TransactionSchema)

export type TransactionsSchema = z.infer<typeof TransactionsSchema>

export const TransactionPaymentRequestSchema = z.object({
  request_id: z
    .string()
    .max(40)
    .meta({
      description:
        'A unique identifier for the transaction, provided by you.  \nThis is used for idempotency to prevent duplicate payments. \nThere are no strict format requirements, but we recommend using UUID v4 values.\n\n:::tip[Retrying requests safely with idempotency]\nIf you do not receive a response (for example, due to a network error or timeout), you can safely retry the request using the same `request_id`. \n\nIf a transaction with the same `request_id` was already created, the API will not create a duplicate transaction.\n\n:::warning[Idempotency expiry]\nIdempotency checks apply only to transactions created **within the last 2 weeks**. \nReusing a `request_id` **after this period** may result in a **new transaction being created**.\n:::',
    }),
  account_id: z.uuid().meta({ description: 'The ID of the account that you send the funds from.' }),
  receiver: PaymentReceiverSchema,
  amount: z.number().meta({ description: 'The amount to transfer.' }),
  currency: CurrencySchema,
  reference: z
    .string()
    .max(140)
    .meta({
      description:
        'The reference for the payment.\n\n- For **BRL**/**KRW**/**VND**/**COP**/**LKR**/**CLP**/**NPR** company transfers, and all **INR** transfers:\n          \n  This field must specify the commercial invoice number.\n\n- For other corridors:\n\n  A piece of text or number you provide to help identify what the payment relates to.\n  It can be used, for example, for reconciliation or tracking purposes.\n\n  You might include an invoice number, account or transaction ID, or any other reference meaningful to you.\n\nIf the provided reference is longer than 140 characters, it will be truncated.\nNote that some recipient banks might truncate the reference even further.',
    })
    .exactOptional(),
  charge_bearer: ChargeBearerSchema.exactOptional(),
  transfer_reason_code: TransferReasonCodeSchema.exactOptional(),
  exchange_reason_code: ExchangeReasonCodeSchema.exactOptional(),
  fiscal_code: z
    .string()
    .regex(/^[a-zA-Z0-9]+$/)
    .max(50)
    .meta({
      description:
        "Fiscal code of the payer, required for payments to Romanian tax authority beneficiaries (counterparty BIC: `TREZROBUXXX`).\n\nThe business's own tax identification number (TIN) is attached automatically from the business profile.",
      examples: ['RO12345678'],
    })
    .exactOptional(),
  name_validation_id: z
    .uuid()
    .meta({
      description:
        'The identifier returned by a preceding [account name validation (CoP)](https://developer.revolut.com/docs/api/business#validate-account-name) check.\n\nPass this to link the CoP check to the payment, preventing rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
      examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    })
    .exactOptional(),
})

export type TransactionPaymentRequestSchema = z.infer<typeof TransactionPaymentRequestSchema>

export const TransferReasonSchema = z.object({
  country: CountryCodeSchema,
  currency: CurrencySchema,
  code: z
    .enum([
      'advertising',
      'advisor_fees',
      'business_insurance',
      'construction',
      'delivery',
      'education',
      'family',
      'fund_investment',
      'goods',
      'homesend',
      'hotel',
      'exports',
      'insurance_claims',
      'insurance_premium',
      'loan_repayment',
      'medical',
      'office',
      'other_fees',
      'personal_transfer',
      'property_purchase',
      'property_rental',
      'royalties',
      'services',
      'share_investment',
      'tax',
      'transfer',
      'transportation',
      'travel',
      'utilities',
    ])
    .meta({ description: 'Category name of the transfer reason.' }),
  description: z.string().meta({ description: 'The description of the given transfer reason.' }),
})

export type TransferReasonSchema = z.infer<typeof TransferReasonSchema>

export const TransferReasonsSchema = z.array(TransferReasonSchema)

export type TransferReasonsSchema = z.infer<typeof TransferReasonsSchema>

export const TransferRequestSchema = z
  .object({
    request_id: z
      .string()
      .max(40)
      .meta({
        description:
          'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that a transfer is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transfer.\n:::',
      }),
    source_account_id: z
      .uuid()
      .meta({ description: 'The ID of the source account that you transfer the funds from.' }),
    target_account_id: z
      .uuid()
      .meta({ description: 'The ID of the target account that you transfer the funds to.' }),
    amount: z.number().meta({ description: 'The amount of the funds to be transferred.' }),
    currency: CurrencySchema,
    reference: z
      .string()
      .meta({ description: 'The reference for the funds transfer.' })
      .exactOptional(),
  })
  .meta({
    description: 'Transfer the funds between accounts of the business in the same currency.',
  })

export type TransferRequestSchema = z.infer<typeof TransferRequestSchema>

export const TransferResponseSchema = z.object({
  id: z.string().meta({ description: 'The ID of the transaction created.' }),
  state: TransactionStateSchema,
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  completed_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    })
    .exactOptional(),
})

export type TransferResponseSchema = z.infer<typeof TransferResponseSchema>

export const UpdateAccountingCategoryRequestSchema = z
  .looseObject({
    name: z
      .string()
      .min(1)
      .max(60)
      .meta({
        description: 'The new full name for the accounting category.',
        examples: ['Work From Home equipment'],
      })
      .exactOptional(),
    code: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The new code name for the accounting category.', examples: ['WFH'] })
      .exactOptional(),
    default_tax_rate_id: z
      .uuid()
      .meta({
        description:
          'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
        examples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ description: 'The new settings for the accounting category.' })

export type UpdateAccountingCategoryRequestSchema = z.infer<
  typeof UpdateAccountingCategoryRequestSchema
>

export const UpdateDraftPaymentRequestSchema = z
  .looseObject({
    receiver: PaymentReceiverSchema.exactOptional(),
    amount: z
      .number()
      .positive()
      .meta({ description: 'The amount of the payment.' })
      .exactOptional(),
    currency: CurrencySchema.exactOptional(),
    reference: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description:
          'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
      })
      .exactOptional(),
    charge_bearer: z
      .enum(['shared', 'debtor'])
      .nullable()
      .meta({
        description:
          'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
      })
      .exactOptional(),
    transfer_reason_code: TransferReasonCodeSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ description: 'The updated details of a single payment in a payment draft.' })

export type UpdateDraftPaymentRequestSchema = z.infer<typeof UpdateDraftPaymentRequestSchema>

export const UpdateLabelGroupRequestSchema = z
  .object({
    name: z.string().min(1).max(100).meta({ description: 'The new name for the label group.' }),
  })
  .meta({ description: 'The new name for the label group.' })

export type UpdateLabelGroupRequestSchema = z.infer<typeof UpdateLabelGroupRequestSchema>

export const UpdateLabelRequestSchema = z
  .object({ name: z.string().min(1).max(100).meta({ description: 'The new name for the label.' }) })
  .meta({ description: 'The new name for the label.' })

export type UpdateLabelRequestSchema = z.infer<typeof UpdateLabelRequestSchema>

export const UpdatePaymentDraftRequestSchema = z
  .looseObject({
    title: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ description: 'The title of the payment draft. To clear the title, provide `null`.' })
      .exactOptional(),
    schedule_for: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ description: 'The updated metadata of a payment draft.' })

export type UpdatePaymentDraftRequestSchema = z.infer<typeof UpdatePaymentDraftRequestSchema>

export const UpdateTaxRateRequestSchema = z
  .looseObject({
    name: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'The new name for the tax rate.' })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ description: 'The new setting for the tax rate.' })

export type UpdateTaxRateRequestSchema = z.infer<typeof UpdateTaxRateRequestSchema>

export const UpdateWebhookRequestSchema = z.object({
  url: UrlSchema.meta({
    description:
      'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
  }).exactOptional(),
  events: z
    .array(WebhookEventTypeSchema)
    .meta({ description: 'A list of event types to subscribe to.' })
    .exactOptional(),
})

export type UpdateWebhookRequestSchema = z.infer<typeof UpdateWebhookRequestSchema>

export const AccountNameValidationIdSchema = z
  .uuid()
  .meta({
    description:
      'The unique identifier of a CoP (Confirmation of Payee) check.\n\nPass this as `name_validation_id` on a subsequent [`POST /pay`](https://developer.revolut.com/docs/api/business#create-payment) request to link the check to the payment.\nThis prevents rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
    examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
  })

export type AccountNameValidationIdSchema = z.infer<typeof AccountNameValidationIdSchema>

export const ValidateAccountNameRequestSchema = z.any()

export type ValidateAccountNameRequestSchema = z.infer<typeof ValidateAccountNameRequestSchema>

export const ValidateAccountNameRequestUKSchema = z.object({
  account_no: z.string().meta({ description: 'The account number of the counterparty.' }),
  sort_code: z.string().meta({ description: "The sort code of the counterparty's account." }),
  company_name: z
    .string()
    .meta({
      description:
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
    })
    .exactOptional(),
  individual_name: z
    .object({
      first_name: z.string().meta({ description: 'The first name of the recipient.' }),
      last_name: z.string().meta({ description: 'The last name of the recipient.' }),
    })
    .meta({
      description:
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
    })
    .exactOptional(),
})

export type ValidateAccountNameRequestUKSchema = z.infer<typeof ValidateAccountNameRequestUKSchema>

export const ValidateAccountNameRequestAUSchema = z.object({
  account_no: z.string().meta({ description: 'The account number of the counterparty.' }),
  bsb: z
    .string()
    .meta({
      description:
        "The BSB (Bank-State-Branch) number for the counterparty's account.\nUsed to identify the bank and branch in Australia.",
    }),
  company_name: z
    .string()
    .meta({
      description:
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
    })
    .exactOptional(),
  individual_name: z
    .object({
      first_name: z.string().meta({ description: 'The first name of the recipient.' }),
      last_name: z.string().meta({ description: 'The last name of the recipient.' }),
    })
    .meta({
      description:
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
    })
    .exactOptional(),
})

export type ValidateAccountNameRequestAUSchema = z.infer<typeof ValidateAccountNameRequestAUSchema>

export const ValidateAccountNameRequestROSchema = z.object({
  iban: z
    .string()
    .meta({
      description: "The IBAN (International Bank Account Number) for the counterparty's account.",
    }),
  bic: z
    .string()
    .meta({
      description:
        "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nThis value is optional. \nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
    })
    .exactOptional(),
  recipient_country: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .meta({
      description:
        "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\n\nFor RO CoP, the **possible value** is `RO`.",
      examples: ['RO'],
    }),
  recipient_currency: z
    .string()
    .regex(/^[A-Z]{3}$/)
    .meta({
      description:
        'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor RO CoP, the **possible value** is `RON`.\n',
      examples: ['RON'],
    }),
  company_name: z
    .string()
    .meta({
      description:
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n',
    })
    .exactOptional(),
  individual_name: z
    .object({
      first_name: z.string().meta({ description: 'The first name of the recipient.' }),
      last_name: z.string().meta({ description: 'The last name of the recipient.' }),
    })
    .meta({
      description:
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n",
    })
    .exactOptional(),
})

export type ValidateAccountNameRequestROSchema = z.infer<typeof ValidateAccountNameRequestROSchema>

export const ValidateAccountNameRequestEURSchema = z.object({
  iban: z
    .string()
    .meta({
      description: "The IBAN (International Bank Account Number) for the counterparty's account.",
    }),
  bic: z
    .string()
    .meta({
      description:
        "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
    })
    .exactOptional(),
  recipient_country: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .meta({
      description:
        "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
      examples: ['FR'],
    }),
  recipient_currency: z
    .string()
    .regex(/^[A-Z]{3}$/)
    .meta({
      description:
        'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor VoP, the **possible value** is `EUR`.\n',
      examples: ['EUR'],
    }),
  company_name: z
    .string()
    .meta({
      description:
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
    })
    .exactOptional(),
  individual_name: z
    .object({
      first_name: z.string().meta({ description: 'The first name of the recipient.' }),
      last_name: z.string().meta({ description: 'The last name of the recipient.' }),
    })
    .meta({
      description:
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
    })
    .exactOptional(),
})

export type ValidateAccountNameRequestEURSchema = z.infer<
  typeof ValidateAccountNameRequestEURSchema
>

export const ValidateAccountNameResponseSchema = z.any()

export type ValidateAccountNameResponseSchema = z.infer<typeof ValidateAccountNameResponseSchema>

export const ValidateAccountNameResponseUKSchema = z.object({
  result_code: z
    .enum(['matched', 'close_match', 'not_matched', 'cannot_be_checked', 'temporarily_unavailable'])
    .meta({
      description:
        "The result of the check. \n\nPossible values for UK:\n\n| Result code       | Description |\n|-------------------|-------------|\n| **`matched`**     | The name and account type match the provided details. |\n| **`close_match`** | The name and/or account type are similar to the provided values: <ul><li>The name is a match, but the account type is incorrect. For example, an individual recipient's name was provided under `company_name`. The **actual account type** is returned.</li><li>The name is similar to the provided values. Account type is correct. The **actual name** is returned.</li><li>The name is similar to the provided values, and the account type is incorrect. The **actual values** are returned.</li></ul>The actual values are returned. |\n| **`not_matched`** | The name and account type don't match the provided values. |\n| **`cannot_be_checked`** | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
    }),
  reason: AccountNameValidationReasonUKSchema.exactOptional(),
  company_name: z
    .string()
    .meta({
      description:
        'The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned, otherwise, the name you provided is returned.',
    })
    .exactOptional(),
  individual_name: z
    .object({
      first_name: z.string().meta({ description: 'The first name of the recipient.' }),
      last_name: z.string().meta({ description: 'The last name of the recipient.' }),
    })
    .meta({
      description:
        'The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned in full.',
    })
    .exactOptional(),
  name_validation_id: AccountNameValidationIdSchema.exactOptional(),
})

export type ValidateAccountNameResponseUKSchema = z.infer<
  typeof ValidateAccountNameResponseUKSchema
>

export const ValidateAccountNameResponseAUSchema = z.object({
  result_code: z
    .enum(['matched', 'close_match', 'not_matched', 'cannot_be_checked', 'temporarily_unavailable'])
    .meta({
      description:
        "The result of the check. \n\nPossible values for AU:\n\n| Result code                        | Description |\n|------------------------------------|-------------|\n| **`matched`**                      | The name matches the provided details. For personal accounts, this also covers **close matches**, in which case the **actual name** is returned. |\n| **`close_match` (business account)** | The name is similar to the provided value. |\n| **`not_matched`**                  | The name doesn't match the provided values. |\n| **`cannot_be_checked`**            | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`**      | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
    }),
  reason: AccountNameValidationReasonAUSchema.exactOptional(),
  company_name: z
    .string()
    .meta({
      description:
        "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
    })
    .exactOptional(),
  individual_name: z
    .object({
      first_name: z.string().meta({ description: 'The first name of the recipient.' }),
      last_name: z.string().meta({ description: 'The last name of the recipient.' }),
    })
    .meta({
      description:
        "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
    })
    .exactOptional(),
  name_validation_id: AccountNameValidationIdSchema.exactOptional(),
})

export type ValidateAccountNameResponseAUSchema = z.infer<
  typeof ValidateAccountNameResponseAUSchema
>

export const ValidateAccountNameResponseROSchema = z.object({
  result_code: z
    .enum(['matched', 'close_match', 'not_matched', 'cannot_be_checked', 'temporarily_unavailable'])
    .meta({
      description:
        "The result of the check. \n\nFor RO CoP, the API **checks if an account exists for the provided IBAN**.\nPossible results are:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | An account with the provided IBAN was found. When this status is returned, the API also returns a partial name of the account holder. Use this returned name to validate your recipient's details. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
    }),
  reason: AccountNameValidationReasonROSchema.exactOptional(),
  company_name: z
    .string()
    .meta({
      description:
        "The **partially masked** name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
      examples: ['Rodri**** SA'],
    })
    .exactOptional(),
  individual_name: z
    .object({
      first_name: z
        .string()
        .meta({ description: 'The first name of the recipient.', examples: ['Alexandru'] }),
      last_name: z
        .string()
        .meta({ description: 'The initial of the last name of the recipient.', examples: ['I.'] }),
    })
    .meta({
      description:
        "The partial name of the recipient when the account type is personal, that is, the first name and the last name's initial.\nProvided only if `company_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
    })
    .exactOptional(),
  name_validation_id: AccountNameValidationIdSchema.exactOptional(),
})

export type ValidateAccountNameResponseROSchema = z.infer<
  typeof ValidateAccountNameResponseROSchema
>

export const ValidateAccountNameResponseEURSchema = z.object({
  result_code: z
    .enum(['matched', 'close_match', 'not_matched', 'cannot_be_checked', 'temporarily_unavailable'])
    .meta({
      description:
        "The result of the check. \n\nPossible values for EUR:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | The name matches the provided details. |\n| **`close_match`**           | The recipient's name is similar to the provided value. The **actual name** is returned. |\n| **`not_matched`**           | The name and account type don't match the provided values. The **name provided in the request** is returned. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support VoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
    }),
  reason: AccountNameValidationReasonEURSchema.exactOptional(),
  company_name: z
    .string()
    .meta({
      description:
        "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
    })
    .exactOptional(),
  individual_name: z
    .object({
      first_name: z.string().meta({ description: 'The first name of the recipient.' }),
      last_name: z.string().meta({ description: 'The last name of the recipient.' }),
    })
    .meta({
      description:
        "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
    })
    .exactOptional(),
  name_validation_id: AccountNameValidationIdSchema.exactOptional(),
})

export type ValidateAccountNameResponseEURSchema = z.infer<
  typeof ValidateAccountNameResponseEURSchema
>

export const WebhookV1Schema = z.object({
  url: z
    .url()
    .meta({
      description:
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
    }),
})

export type WebhookV1Schema = z.infer<typeof WebhookV1Schema>

export const WebhookV2BasicSchema = z
  .object({
    id: z.uuid().meta({ description: 'The ID of the webhook.' }),
    url: z
      .url()
      .meta({
        description:
          'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
      }),
    events: z
      .array(WebhookEventTypeSchema)
      .meta({ description: 'The list of event types that you are subscribed to.' }),
  })
  .meta({
    examples: [
      {
        id: '6fc346be-5cb5-4c14-aadc-e8aba6a655d7',
        url: 'https://www.example.com/',
        events: ['TransactionCreated'],
      },
    ],
  })

export type WebhookV2BasicSchema = z.infer<typeof WebhookV2BasicSchema>

export const WebhookV2Schema = z
  .object({
    id: z.uuid().meta({ description: 'The ID of the webhook.' }),
    url: z
      .url()
      .meta({
        description:
          'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
      }),
    events: z
      .array(WebhookEventTypeSchema)
      .meta({ description: 'The list of event types that you are subscribed to.' }),
    signing_secret: z.string().meta({ description: 'The signing secret for the webhook.' }),
  })
  .meta({
    examples: [
      {
        id: '6fc346be-5cb5-4c14-aadc-e8aba6a655d7',
        url: 'https://www.example.com/',
        events: ['TransactionCreated'],
        signing_secret: 'wsk_4jETWMz1g1b37gCONjNp84t2KSSIT7dK',
      },
    ],
  })

export type WebhookV2Schema = z.infer<typeof WebhookV2Schema>

export const WebhooksSchema = z.array(WebhookV2BasicSchema)

export type WebhooksSchema = z.infer<typeof WebhooksSchema>

export const WebhookEventSchema = z
  .object({
    id: z.uuid().meta({ description: 'The ID of the webhook event.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the event was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the event was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    webhook_id: z.uuid().meta({ description: 'The ID of the webhook for which the event failed.' }),
    webhook_url: z
      .url()
      .meta({
        description:
          'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
      }),
    payload: z.object({}).meta({ description: 'The details of the failed event.' }),
    last_sent_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the last attempt at the event delivery occurred in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A webhook event' })

export type WebhookEventSchema = z.infer<typeof WebhookEventSchema>

export const WebhookEventsSchema = z.array(WebhookEventSchema)

export type WebhookEventsSchema = z.infer<typeof WebhookEventsSchema>

export const WebhookSigningSecretRotateRequestSchema = z.object({
  expiration_period: z.iso
    .duration()
    .default('P0D')
    .meta({
      description:
        'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
      examples: ['PT5H30M'],
    })
    .exactOptional(),
})

export type WebhookSigningSecretRotateRequestSchema = z.infer<
  typeof WebhookSigningSecretRotateRequestSchema
>

export const AnalyticsAggregationCycleSchema = z
  .enum(['day', 'week', 'month', 'quarter', 'year'])
  .meta({
    description:
      'The length of the interval that each returned data point covers, for example `month` returns one data point per month in the requested period.',
    examples: ['month'],
  })

export type AnalyticsAggregationCycleSchema = z.infer<typeof AnalyticsAggregationCycleSchema>

export const AnalyticsAssetTypeSchema = z
  .enum(['cash', 'savings_deposits', 'savings_mmf', 'merchant', 'crypto'])
  .meta({
    description:
      "The type of the asset contributing to the total wealth:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |",
    examples: ['cash'],
  })

export type AnalyticsAssetTypeSchema = z.infer<typeof AnalyticsAssetTypeSchema>

export const AnalyticsAssetGroupSchema = z
  .enum(['cash', 'treasury', 'merchant'])
  .meta({
    description:
      'A group of asset types:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Cash accounts. |\n| **`treasury`** | Combines `savings_deposits`, `savings_mmf`, and `crypto`. |\n| **`merchant`** | Merchant balances. |',
    examples: ['treasury'],
  })

export type AnalyticsAssetGroupSchema = z.infer<typeof AnalyticsAssetGroupSchema>

export const AnalyticsCurrencySchema = z
  .string()
  .regex(/^[A-Z]{3}$/)
  .meta({
    description:
      'The currency of the amount, provided as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code or a standard cryptocurrency code such as `BTC` or `ETH`.',
    examples: ['GBP'],
  })

export type AnalyticsCurrencySchema = z.infer<typeof AnalyticsCurrencySchema>

export const AnalyticsMoneySchema = z
  .object({
    amount: z
      .string()
      .regex(/^-?\d+(\.\d+)?$/)
      .meta({ description: 'The monetary amount as a decimal string.', examples: ['1099.72'] }),
    currency: AnalyticsCurrencySchema,
  })
  .meta({ description: 'A monetary amount and the currency it is expressed in.' })

export type AnalyticsMoneySchema = z.infer<typeof AnalyticsMoneySchema>

export const AnalyticsTransactionTypeSchema = z
  .string()
  .meta({
    description:
      'The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
    examples: ['topup'],
  })

export type AnalyticsTransactionTypeSchema = z.infer<typeof AnalyticsTransactionTypeSchema>

export const AnalyticsTransactionTypesSchema = z
  .array(
    AnalyticsTransactionTypeSchema.meta({
      description:
        '**Array item:** The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
    }),
  )
  .max(100)
  .meta({
    description: 'Restricts the analytics to transactions of the given types.',
    examples: [['topup', 'transfer']],
  })

export type AnalyticsTransactionTypesSchema = z.infer<typeof AnalyticsTransactionTypesSchema>

export const AnalyticsPageTokenSchema = z
  .string()
  .max(4096)
  .meta({
    description:
      'An opaque cursor taken from `next_page_token` in a previous response.\nOmit it to retrieve the first page.',
    examples: ['eyJvZmZzZXQiOjJ9'],
  })

export type AnalyticsPageTokenSchema = z.infer<typeof AnalyticsPageTokenSchema>

export const AnalyticsLimitSchema = z
  .int()
  .min(1)
  .max(500)
  .default(100)
  .meta({ description: 'The maximum number of rows to return per page.', examples: [20] })

export type AnalyticsLimitSchema = z.infer<typeof AnalyticsLimitSchema>

export const AnalyticsReportingPeriodStartSchema = z.iso
  .date()
  .meta({
    description:
      "The start date of the reporting period (inclusive).\nInterpreted in the business's timezone.\nCannot be in the future.",
    examples: ['2025-01-01'],
  })

export type AnalyticsReportingPeriodStartSchema = z.infer<
  typeof AnalyticsReportingPeriodStartSchema
>

export const AnalyticsReportingPeriodEndSchema = z.iso
  .date()
  .meta({
    description:
      "The end date of the reporting period (exclusive).\nInterpreted in the business's timezone.\nMust be 1-365 days after `from`.\nCannot be in the future.\nFor example, to cover all of January 2025, set the dates as follows: `from` -> `2025-01-01`, `to` -> `2025-02-01`.",
    examples: ['2025-02-01'],
  })

export type AnalyticsReportingPeriodEndSchema = z.infer<typeof AnalyticsReportingPeriodEndSchema>

export const AnalyticsAccountIdsSchema = z
  .array(
    z
      .uuid()
      .meta({ description: '**Array item:** The ID of an account to include in the analytics.' }),
  )
  .max(100)
  .meta({
    description:
      'Restricts the analytics to transactions on the given accounts. If not provided, the analytics cover all accounts of the business.',
    examples: [['9d2b4c1e-7a34-4f5a-9b0c-1e6f8a7b2c3d', 'b3d9e7f1-4c2a-4b8e-9d5f-6a7b8c9d0e1f']],
  })

export type AnalyticsAccountIdsSchema = z.infer<typeof AnalyticsAccountIdsSchema>

export const AnalyticsCurrenciesSchema = z
  .array(
    AnalyticsCurrencySchema.meta({
      description:
        '**Array item:** An [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code or a standard cryptocurrency code such as `BTC` or `ETH`.',
    }),
  )
  .max(100)
  .meta({
    description: 'Restricts the analytics to transactions in the given currencies.',
    examples: [['GBP', 'EUR']],
  })

export type AnalyticsCurrenciesSchema = z.infer<typeof AnalyticsCurrenciesSchema>

export const AnalyticsMerchantIdsSchema = z
  .array(
    z
      .uuid()
      .meta({ description: '**Array item:** The ID of a merchant to include in the analytics.' }),
  )
  .max(100)
  .meta({
    description: 'Restricts the analytics to transactions made with the given merchants.',
    examples: [['5e8a9f2b-3c1d-4e6f-8a7b-2c3d4e5f6a7b']],
  })

export type AnalyticsMerchantIdsSchema = z.infer<typeof AnalyticsMerchantIdsSchema>

export const AnalyticsBrandIdsSchema = z
  .array(
    z
      .uuid()
      .meta({ description: '**Array item:** The ID of a brand to include in the analytics.' }),
  )
  .max(100)
  .meta({
    description:
      'Restricts the analytics to transactions made with the given brands.\nA brand groups multiple merchants.\nFor example, `Amazon UK` and `Amazon PL` are merchants, and `Amazon` is their brand.',
    examples: [['1f2e3d4c-5b6a-4c9d-8e7f-6a5b4c3d2e1f']],
  })

export type AnalyticsBrandIdsSchema = z.infer<typeof AnalyticsBrandIdsSchema>

export const AnalyticsSpendProgramIdsSchema = z
  .array(
    z
      .uuid()
      .meta({
        description: '**Array item:** The ID of a spend program to include in the analytics.',
      }),
  )
  .max(100)
  .meta({
    description: 'Restricts the analytics to transactions made under the given spend programs.',
    examples: [['a1b2c3d4-e5f6-4789-aabb-001122334455', 'b2c3d4e5-f6a7-4898-9abb-112233445566']],
  })

export type AnalyticsSpendProgramIdsSchema = z.infer<typeof AnalyticsSpendProgramIdsSchema>

export const AnalyticsTeamMemberIdsSchema = z
  .array(
    z
      .uuid()
      .meta({
        description: '**Array item:** The ID of a team member to include in the analytics.',
      }),
  )
  .max(100)
  .meta({
    description: 'Restricts the analytics to transactions made by the given team members.',
    examples: [['77c3e5a1-9b8d-4f2e-a6c4-3d5e7f9a1b2c', '88d4f6b2-0c9e-4039-b7d5-4e6f80a2c3d4']],
  })

export type AnalyticsTeamMemberIdsSchema = z.infer<typeof AnalyticsTeamMemberIdsSchema>

export const AnalyticsMerchantCategoriesSchema = z
  .array(
    z
      .string()
      .meta({
        description: '**Array item:** A merchant category to include in the analytics.',
        examples: ['food'],
      }),
  )
  .max(100)
  .meta({
    description: 'Restricts the analytics to transactions with merchants in the given categories.',
    examples: [['food', 'software']],
  })

export type AnalyticsMerchantCategoriesSchema = z.infer<typeof AnalyticsMerchantCategoriesSchema>

export const AnalyticsMerchantCountriesSchema = z
  .array(
    z
      .string()
      .regex(/^[A-Z]{2}$/)
      .meta({
        description:
          '**Array item:** The country of a merchant to include in the analytics, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
        examples: ['GB'],
      }),
  )
  .max(100)
  .meta({
    description: 'Restricts the analytics to transactions with merchants in the given countries.',
    examples: [['GB', 'US']],
  })

export type AnalyticsMerchantCountriesSchema = z.infer<typeof AnalyticsMerchantCountriesSchema>

export const AnalyticsSpendingFilterSchema = z
  .object({
    account_id: AnalyticsAccountIdsSchema.exactOptional(),
    merchant_id: AnalyticsMerchantIdsSchema.exactOptional(),
    brand_id: AnalyticsBrandIdsSchema.exactOptional(),
    spend_program_id: AnalyticsSpendProgramIdsSchema.exactOptional(),
    team_member_id: AnalyticsTeamMemberIdsSchema.exactOptional(),
    currency: AnalyticsCurrenciesSchema.exactOptional(),
    merchant_category: AnalyticsMerchantCategoriesSchema.exactOptional(),
    merchant_country: AnalyticsMerchantCountriesSchema.exactOptional(),
    transaction_type: AnalyticsTransactionTypesSchema.exactOptional(),
  })
  .meta({ description: 'Filters for the spending report.' })

export type AnalyticsSpendingFilterSchema = z.infer<typeof AnalyticsSpendingFilterSchema>

export const AnalyticsSpendingSearchRequestSchema = z.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: AnalyticsSpendingFilterSchema.exactOptional(),
})

export type AnalyticsSpendingSearchRequestSchema = z.infer<
  typeof AnalyticsSpendingSearchRequestSchema
>

export const AnalyticsSpendingBreakdownSearchRequestSchema = z.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: z
    .enum([
      'transaction_type',
      'merchant_category',
      'merchant_country',
      'merchant_group',
      'team_member',
      'currency',
      'spend_program',
    ])
    .meta({ description: 'The dimension to group spending by.', examples: ['merchant_category'] }),
  filter: AnalyticsSpendingFilterSchema.exactOptional(),
  limit: AnalyticsLimitSchema.exactOptional(),
  page_token: AnalyticsPageTokenSchema.exactOptional(),
})

export type AnalyticsSpendingBreakdownSearchRequestSchema = z.infer<
  typeof AnalyticsSpendingBreakdownSearchRequestSchema
>

export const AnalyticsIncomeFilterSchema = z
  .object({
    account_id: AnalyticsAccountIdsSchema.exactOptional(),
    currency: AnalyticsCurrenciesSchema.exactOptional(),
    transaction_type: AnalyticsTransactionTypesSchema.exactOptional(),
  })
  .meta({ description: 'Filters for the income report.' })

export type AnalyticsIncomeFilterSchema = z.infer<typeof AnalyticsIncomeFilterSchema>

export const AnalyticsIncomeSearchRequestSchema = z.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: AnalyticsIncomeFilterSchema.exactOptional(),
})

export type AnalyticsIncomeSearchRequestSchema = z.infer<typeof AnalyticsIncomeSearchRequestSchema>

export const AnalyticsIncomeBreakdownSearchRequestSchema = z.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: z
    .enum(['transaction_type', 'currency'])
    .meta({ description: 'The dimension to group income by.', examples: ['transaction_type'] }),
  filter: AnalyticsIncomeFilterSchema.exactOptional(),
  limit: AnalyticsLimitSchema.exactOptional(),
  page_token: AnalyticsPageTokenSchema.exactOptional(),
})

export type AnalyticsIncomeBreakdownSearchRequestSchema = z.infer<
  typeof AnalyticsIncomeBreakdownSearchRequestSchema
>

export const AnalyticsCashflowFilterSchema = z
  .object({ account_id: AnalyticsAccountIdsSchema.exactOptional() })
  .meta({ description: 'Filters for the cashflow report.' })

export type AnalyticsCashflowFilterSchema = z.infer<typeof AnalyticsCashflowFilterSchema>

export const AnalyticsCashflowSearchRequestSchema = z.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: AnalyticsCashflowFilterSchema.exactOptional(),
})

export type AnalyticsCashflowSearchRequestSchema = z.infer<
  typeof AnalyticsCashflowSearchRequestSchema
>

export const AnalyticsTotalWealthFilterSchema = z
  .object({
    asset_type: z
      .enum(['cash', 'savings_deposits', 'savings_mmf', 'merchant', 'crypto'])
      .meta({
        description:
          "Restricts the report to the given asset type.\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |\n\nOmit it to include all asset types.",
        examples: ['crypto'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Filters for the total wealth report.' })

export type AnalyticsTotalWealthFilterSchema = z.infer<typeof AnalyticsTotalWealthFilterSchema>

export const AnalyticsTotalWealthSearchRequestSchema = z.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  filter: AnalyticsTotalWealthFilterSchema.exactOptional(),
})

export type AnalyticsTotalWealthSearchRequestSchema = z.infer<
  typeof AnalyticsTotalWealthSearchRequestSchema
>

export const AnalyticsTotalWealthBreakdownSearchRequestSchema = z.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: z
    .enum(['asset_type', 'asset_group'])
    .meta({
      description:
        'The dimension to group wealth by:\n\n| Dimension value | Example groupings |\n| --- | --- |\n| **`asset_type`** | `cash`, `savings_deposits`, `savings_mmf`, `merchant`, `crypto` |\n| **`asset_group`** | `cash`, `treasury`, `merchant` |',
      examples: ['asset_type'],
    }),
})

export type AnalyticsTotalWealthBreakdownSearchRequestSchema = z.infer<
  typeof AnalyticsTotalWealthBreakdownSearchRequestSchema
>

export const AnalyticsTimeSeriesDataPointSchema = z
  .object({
    from: z.iso
      .date()
      .meta({
        description:
          "The start date of this data point (inclusive). Interpreted in the business's timezone.",
        examples: ['2025-08-01'],
      }),
    to: z.iso
      .date()
      .meta({
        description:
          "The end date of this data point (exclusive). Interpreted in the business's timezone.",
        examples: ['2025-08-02'],
      }),
    total: AnalyticsMoneySchema.meta({
      description:
        "The total for this data point's interval, i.e. the sum of the transactions in this interval.\nExpressed in the business's base currency.",
    }),
  })
  .meta({ description: 'A single data point of a time series.' })

export type AnalyticsTimeSeriesDataPointSchema = z.infer<typeof AnalyticsTimeSeriesDataPointSchema>

export const AnalyticsSpendingSearchResponseSchema = z
  .object({
    total: AnalyticsMoneySchema.meta({
      description:
        "The total spending for the whole requested period.\nEquals the sum of all data point totals.\nExpressed in the business's base currency.",
    }),
    data_points: z
      .array(
        AnalyticsTimeSeriesDataPointSchema.meta({
          description: '**Array item:** A single data point of the spending time series.',
        }),
      )
      .meta({ description: 'Data points for the requested aggregation cycle.' }),
  })
  .meta({ description: 'A spending time series report with the period total.' })

export type AnalyticsSpendingSearchResponseSchema = z.infer<
  typeof AnalyticsSpendingSearchResponseSchema
>

export const AnalyticsIncomeSearchResponseSchema = z
  .object({
    total: AnalyticsMoneySchema.meta({
      description:
        "The total income for the whole requested period.\nEquals the sum of all data point totals.\nExpressed in the business's base currency.",
    }),
    data_points: z
      .array(
        AnalyticsTimeSeriesDataPointSchema.meta({
          description: '**Array item:** A single data point of the income time series.',
        }),
      )
      .meta({ description: 'Data points for the requested aggregation cycle.' }),
  })
  .meta({ description: 'An income time series report with the period total.' })

export type AnalyticsIncomeSearchResponseSchema = z.infer<
  typeof AnalyticsIncomeSearchResponseSchema
>

export const AnalyticsTotalWealthDataPointSchema = z
  .object({
    from: z.iso
      .date()
      .meta({
        description:
          "The start date of this data point (inclusive). Interpreted in the business's timezone.",
        examples: ['2026-08-01'],
      }),
    to: z.iso
      .date()
      .meta({
        description:
          "The end date of this data point (exclusive). Interpreted in the business's timezone.",
        examples: ['2026-08-02'],
      }),
    total: AnalyticsMoneySchema.meta({
      description:
        "The total value of the business's assets.\nExpressed in the business's base currency.",
    }),
  })
  .meta({ description: 'A single data point of a total wealth time series.' })

export type AnalyticsTotalWealthDataPointSchema = z.infer<
  typeof AnalyticsTotalWealthDataPointSchema
>

export const AnalyticsTotalWealthSearchResponseSchema = z
  .object({
    total: AnalyticsMoneySchema.meta({
      description: "The total wealth of the business.\nExpressed in the business's base currency.",
    }),
    data_points: z
      .array(
        AnalyticsTotalWealthDataPointSchema.meta({
          description: '**Array item:** A single data point of the total wealth time series.',
        }),
      )
      .meta({ description: 'Daily data points over the requested period.' }),
  })
  .meta({ description: 'A total wealth time series report with the period total.' })

export type AnalyticsTotalWealthSearchResponseSchema = z.infer<
  typeof AnalyticsTotalWealthSearchResponseSchema
>

export const AnalyticsTimeSeriesSchema = z
  .object({
    data_points: z
      .array(
        AnalyticsTimeSeriesDataPointSchema.meta({
          description: '**Array item:** A single data point of the cashflow time series.',
        }),
      )
      .meta({ description: 'Data points for the requested aggregation cycle.' }),
  })
  .meta({ description: 'A time series of a cashflow side.' })

export type AnalyticsTimeSeriesSchema = z.infer<typeof AnalyticsTimeSeriesSchema>

export const AnalyticsCashflowSummarySchema = z
  .object({
    total: AnalyticsMoneySchema.meta({
      description:
        "The net cashflow, calculated as income minus spending.\nExpressed in the business's base currency.",
    }),
    total_income: AnalyticsMoneySchema.meta({
      description:
        "The total income for the requested period.\nExpressed in the business's base currency.",
    }),
    total_spent: AnalyticsMoneySchema.meta({
      description:
        "The total spending for the requested period.\nExpressed in the business's base currency.",
    }),
  })
  .meta({ description: 'The period totals of a cashflow report.' })

export type AnalyticsCashflowSummarySchema = z.infer<typeof AnalyticsCashflowSummarySchema>

export const AnalyticsCashflowResponseSchema = z
  .object({
    summary: AnalyticsCashflowSummarySchema,
    income: AnalyticsTimeSeriesSchema.meta({ description: 'The income time series.' }),
    spent: AnalyticsTimeSeriesSchema.meta({ description: 'The spending time series.' }),
  })
  .meta({
    description: 'A cashflow report with income and spending time series and the period totals.',
  })

export type AnalyticsCashflowResponseSchema = z.infer<typeof AnalyticsCashflowResponseSchema>

export const AnalyticsExcludedSummarySchema = z
  .object({
    total: AnalyticsMoneySchema.meta({
      description:
        "The total amount of the excluded transactions.\nExpressed in the business's base currency.",
    }),
    transaction_count: z
      .int()
      .min(0)
      .meta({ description: 'The number of excluded transactions.', examples: [2] }),
  })
  .meta({ description: 'Summary of the transactions that a user excluded from analytics.' })

export type AnalyticsExcludedSummarySchema = z.infer<typeof AnalyticsExcludedSummarySchema>

export const AnalyticsMerchantCategoryRecordInfoSchema = z.object({
  type: z.literal('merchant_category'),
  name: z.string().meta({ description: 'Merchant category display name.', examples: ['software'] }),
})

export type AnalyticsMerchantCategoryRecordInfoSchema = z.infer<
  typeof AnalyticsMerchantCategoryRecordInfoSchema
>

export const AnalyticsMerchantCountryRecordInfoSchema = z.object({
  type: z.literal('merchant_country'),
  country: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .meta({
      description:
        'Merchant country, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
      examples: ['GB'],
    }),
})

export type AnalyticsMerchantCountryRecordInfoSchema = z.infer<
  typeof AnalyticsMerchantCountryRecordInfoSchema
>

export const AnalyticsMerchantGroupRecordInfoSchema = z.object({
  type: z.literal('merchant_group'),
  id: z
    .uuid()
    .meta({
      description:
        'The merchant UUID for the `merchant` group, or the brand UUID for the `brand` group.',
    }),
  group: z
    .enum(['merchant', 'brand'])
    .meta({
      description:
        "Whether the record represents a merchant or a brand.\n\n| Value | Meaning | Example |\n|-------|---------|---------|\n| `merchant` | The merchant doesn't belong to any brand. | Joe's Café |\n| `brand` | The merchant belongs to a brand. | Amazon |",
    }),
  name: z
    .string()
    .meta({ description: 'Display name of the merchant or brand.', examples: ['Software Ltd'] })
    .exactOptional(),
})

export type AnalyticsMerchantGroupRecordInfoSchema = z.infer<
  typeof AnalyticsMerchantGroupRecordInfoSchema
>

export const AnalyticsTeamMemberRecordInfoSchema = z.object({
  type: z.literal('team_member'),
  id: z.uuid().meta({ description: 'The team member UUID.' }),
})

export type AnalyticsTeamMemberRecordInfoSchema = z.infer<
  typeof AnalyticsTeamMemberRecordInfoSchema
>

export const AnalyticsTransactionTypeRecordInfoSchema = z.object({
  type: z.literal('transaction_type'),
  transaction_type: AnalyticsTransactionTypeSchema,
})

export type AnalyticsTransactionTypeRecordInfoSchema = z.infer<
  typeof AnalyticsTransactionTypeRecordInfoSchema
>

export const AnalyticsCurrencyRecordInfoSchema = z.object({
  type: z.literal('currency'),
  currency: AnalyticsCurrencySchema,
})

export type AnalyticsCurrencyRecordInfoSchema = z.infer<typeof AnalyticsCurrencyRecordInfoSchema>

export const AnalyticsSpendProgramRecordInfoSchema = z.object({
  type: z.literal('spend_program'),
  id: z.uuid().meta({ description: 'The spend program UUID.' }),
  name: z
    .string()
    .meta({ description: 'Display name of the spend program.', examples: ['Team budget'] })
    .exactOptional(),
})

export type AnalyticsSpendProgramRecordInfoSchema = z.infer<
  typeof AnalyticsSpendProgramRecordInfoSchema
>

export const AnalyticsSpendingRecordInfoSchema = z
  .xor([
    z.intersection(
      AnalyticsMerchantCategoryRecordInfoSchema,
      z.object({ type: z.literal('merchant_category') }),
    ),
    z.intersection(
      AnalyticsMerchantCountryRecordInfoSchema,
      z.object({ type: z.literal('merchant_country') }),
    ),
    z.intersection(
      AnalyticsMerchantGroupRecordInfoSchema,
      z.object({ type: z.literal('merchant_group') }),
    ),
    z.intersection(
      AnalyticsTeamMemberRecordInfoSchema,
      z.object({ type: z.literal('team_member') }),
    ),
    z.intersection(
      AnalyticsTransactionTypeRecordInfoSchema,
      z.object({ type: z.literal('transaction_type') }),
    ),
    z.intersection(AnalyticsCurrencyRecordInfoSchema, z.object({ type: z.literal('currency') })),
    z.intersection(
      AnalyticsSpendProgramRecordInfoSchema,
      z.object({ type: z.literal('spend_program') }),
    ),
  ])
  .meta({
    description:
      'The dimension value that a spending breakdown row represents, for example a merchant category name or a team member ID.',
  })

export type AnalyticsSpendingRecordInfoSchema = z.infer<typeof AnalyticsSpendingRecordInfoSchema>

export const AnalyticsIncomeRecordInfoSchema = z
  .xor([
    z.intersection(
      AnalyticsTransactionTypeRecordInfoSchema,
      z.object({ type: z.literal('transaction_type') }),
    ),
    z.intersection(AnalyticsCurrencyRecordInfoSchema, z.object({ type: z.literal('currency') })),
  ])
  .meta({
    description:
      'The dimension value that an income breakdown row represents, for example a currency code or transaction type.',
  })

export type AnalyticsIncomeRecordInfoSchema = z.infer<typeof AnalyticsIncomeRecordInfoSchema>

export const AnalyticsAssetTypeRecordInfoSchema = z.object({
  type: z.literal('asset_type'),
  asset_type: AnalyticsAssetTypeSchema,
})

export type AnalyticsAssetTypeRecordInfoSchema = z.infer<typeof AnalyticsAssetTypeRecordInfoSchema>

export const AnalyticsAssetGroupRecordInfoSchema = z.object({
  type: z.literal('asset_group'),
  asset_group: AnalyticsAssetGroupSchema,
})

export type AnalyticsAssetGroupRecordInfoSchema = z.infer<
  typeof AnalyticsAssetGroupRecordInfoSchema
>

export const AnalyticsSpendingAggregationRecordSchema = z
  .object({
    record_type: z
      .enum(['default', 'other', 'excluded'])
      .meta({
        description:
          'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
        examples: ['default'],
      }),
    record_info: AnalyticsSpendingRecordInfoSchema.meta({
      description:
        'The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records.',
    }).exactOptional(),
    total: AnalyticsMoneySchema.meta({
      description: "The total of the transactions in this group, in the business's base currency.",
    }),
    percentage: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description: 'The share of the overall total that this group represents, on a 0-100 scale.',
        examples: [27.4],
      }),
    transaction_count: z
      .int()
      .min(0)
      .meta({ description: 'The number of transactions in this group.', examples: [42] }),
  })
  .meta({
    description:
      'A single row of a spending breakdown, i.e. one group of transactions that share the value of the requested dimension.',
  })

export type AnalyticsSpendingAggregationRecordSchema = z.infer<
  typeof AnalyticsSpendingAggregationRecordSchema
>

export const AnalyticsIncomeAggregationRecordSchema = z
  .object({
    record_type: z
      .enum(['default', 'other', 'excluded'])
      .meta({
        description:
          'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
        examples: ['default'],
      }),
    record_info: AnalyticsIncomeRecordInfoSchema.meta({
      description:
        'The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records.',
    }).exactOptional(),
    total: AnalyticsMoneySchema.meta({
      description: "The total of the transactions in this group, in the business's base currency.",
    }),
    percentage: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description: 'The share of the overall total that this group represents, on a 0-100 scale.',
        examples: [27.4],
      }),
    transaction_count: z
      .int()
      .min(0)
      .meta({ description: 'The number of transactions in this group.', examples: [42] }),
  })
  .meta({
    description:
      'A single row of a income breakdown, i.e. one group of transactions that share the value of the requested dimension.',
  })

export type AnalyticsIncomeAggregationRecordSchema = z.infer<
  typeof AnalyticsIncomeAggregationRecordSchema
>

export const AnalyticsSpendingBreakdownResponseSchema = z
  .object({
    total: AnalyticsMoneySchema.meta({
      description:
        "The total spending for the whole requested period, across all aggregation groups.\nExpressed in the business's base currency.",
    }),
    aggregations: z
      .array(
        AnalyticsSpendingAggregationRecordSchema.meta({
          description: '**Array item:** A single row of the breakdown.',
        }),
      )
      .meta({
        description:
          "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
      }),
    next_page_token: z
      .string()
      .meta({
        description: 'An opaque cursor for the next page. Omitted when no further pages exist.',
      })
      .exactOptional(),
    excluded: AnalyticsExcludedSummarySchema.meta({
      description:
        'Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A spending breakdown report with the period total and one row per dimension value.',
  })

export type AnalyticsSpendingBreakdownResponseSchema = z.infer<
  typeof AnalyticsSpendingBreakdownResponseSchema
>

export const AnalyticsIncomeBreakdownResponseSchema = z
  .object({
    total: AnalyticsMoneySchema.meta({
      description:
        "The total income for the whole requested period, across all aggregation groups.\nExpressed in the business's base currency.",
    }),
    aggregations: z
      .array(
        AnalyticsIncomeAggregationRecordSchema.meta({
          description: '**Array item:** A single row of the breakdown.',
        }),
      )
      .meta({
        description:
          "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
      }),
    next_page_token: z
      .string()
      .meta({
        description: 'An opaque cursor for the next page. Omitted when no further pages exist.',
      })
      .exactOptional(),
    excluded: AnalyticsExcludedSummarySchema.meta({
      description:
        'Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An income breakdown report with the period total and one row per dimension value.',
  })

export type AnalyticsIncomeBreakdownResponseSchema = z.infer<
  typeof AnalyticsIncomeBreakdownResponseSchema
>

export const AnalyticsTotalWealthAggregationRecordSchema = z
  .object({
    record_type: z
      .literal('default')
      .meta({
        description:
          'The type of this record.\nTotal wealth breakdowns contain only `default` records.\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of assets sharing the requested dimension value. |',
        examples: ['default'],
      }),
    record_info: z
      .xor([
        z.intersection(
          AnalyticsAssetTypeRecordInfoSchema,
          z.object({ type: z.literal('asset_type') }),
        ),
        z.intersection(
          AnalyticsAssetGroupRecordInfoSchema,
          z.object({ type: z.literal('asset_group') }),
        ),
      ])
      .meta({ description: 'The asset type or group of this row.' }),
    total: AnalyticsMoneySchema.meta({
      description: "The total value of the assets in this group, in the business's base currency.",
    }),
    percentage: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description: 'The share of the overall total that this group represents, on a 0-100 scale.',
        examples: [60],
      }),
    account_count: z
      .int()
      .min(0)
      .meta({ description: 'The number of accounts included in this group.', examples: [3] }),
  })
  .meta({
    description: 'A single row of a total wealth breakdown, i.e. one asset type or asset group.',
  })

export type AnalyticsTotalWealthAggregationRecordSchema = z.infer<
  typeof AnalyticsTotalWealthAggregationRecordSchema
>

export const AnalyticsTotalWealthBreakdownResponseSchema = z
  .object({
    total: AnalyticsMoneySchema.meta({
      description: "The total wealth of the business.\nExpressed in the business's base currency.",
    }),
    aggregations: z
      .array(
        AnalyticsTotalWealthAggregationRecordSchema.meta({
          description: '**Array item:** A single row of the total wealth breakdown.',
        }),
      )
      .meta({
        description:
          "Rows for the requested dimension, ordered by total in the business's base currency in descending order.\nRows with the same total keep the order in which the values are listed in the enum - see `record_info.asset_type` and `record_info.asset_group`.\nGroup totals and account counts are combined before percentages are calculated.",
      }),
  })
  .meta({ description: 'A total wealth breakdown by asset type or asset group.' })

export type AnalyticsTotalWealthBreakdownResponseSchema = z.infer<
  typeof AnalyticsTotalWealthBreakdownResponseSchema
>

export const ErrorV2Schema = z
  .object({
    code: z.string().meta({ description: 'The error code.' }),
    message: z.string().meta({ description: 'The description of the error.' }),
    error_id: z
      .uuid()
      .meta({ description: 'The ID of the specific error instance. Used for traceability.' }),
  })
  .meta({ description: 'An error response.' })

export type ErrorV2Schema = z.infer<typeof ErrorV2Schema>

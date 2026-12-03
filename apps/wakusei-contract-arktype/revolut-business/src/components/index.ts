import { type } from 'arktype'

export const AccountingCategoryResponseSchema = type({
  id: type('string.uuid').describe('The unique ID of the accounting category.'),
  name: type('string').describe('The name of the accounting category.'),
  'code?': type('string').describe('The code of the accounting category.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the accounting category was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the accounting category was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'default_tax_rate_id?': type('string.uuid').describe(
    'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) applied to items in this accounting category unless overridden for a specific item.',
  ),
})

export type AccountingCategoryResponseSchema = typeof AccountingCategoryResponseSchema.infer

export const AccountingTaxRateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The name of the tax.'),
  'percentage?': type('number >= 0 & number <= 100').describe(
    'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
  ),
}).describe('The tax rate that can be applied to financial records, such as expenses.')

export type AccountingTaxRateSchema = typeof AccountingTaxRateSchema.infer

export const AccountCurrencySchema = type('string')
  .and(/^[A-Z]{3}$/)
  .describe('[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.')

export type AccountCurrencySchema = typeof AccountCurrencySchema.infer

export const AccountSchema = type({
  id: type('string.uuid').describe('The account ID.'),
  'name?': type('string').describe('The account name.'),
  balance: type('number').describe('The current balance on the account.'),
  currency: AccountCurrencySchema,
  state: type("'active' | 'inactive'").describe('Indicates the state of the account.'),
  public: type('boolean').describe(
    'Indicates whether the account is visible to other businesses on Revolut.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the account was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the account was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  account_type: type(
    "'current' | 'merchant' | 'savings' | 'credit' | 'debt' | 'blocking' | 'other'",
  ).describe(
    "The type of the account.\n\n| Value | Description |\n| --- | --- |\n| **`current`** | Standard account for everyday spending and transfers. |\n| **`merchant`** | Account for receiving payments as a [merchant](https://developer.revolut.com/docs/guides/merchant/introduction), for example from sales, invoices, and payment requests. |\n| **`savings`** | Savings account, such as a vault or cashback account. |\n| **`credit`** | Account associated with a credit card. |\n| **`debt`** | Account holding funds blocked or collected on behalf of a government authority. The account holder can't use these funds, and they contribute to the total negative balance. |\n| **`blocking`** | Account holding funds temporarily blocked during a compliance review. |\n| **`other`** | Any account type not covered by the above categories. |",
  ),
}).describe('')

export type AccountSchema = typeof AccountSchema.infer

export const AccountsSchema = type(AccountSchema).array()

export type AccountsSchema = typeof AccountsSchema.infer

export const BeneficiaryAddressSchema = type({
  'street_line1?': type('string').describe('Street line 1 information.'),
  'street_line2?': type('string').describe('Street line 2 information.'),
  'region?': type('string').describe(
    'The name of the region (state or province), for example, Ontario for Canada.',
  ),
  'city?': type('string').describe('The name of the city.'),
  country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    ),
  postcode: type('string').describe('The postcode of the counterparty address.'),
}).describe('The address of the counterparty.')

export type BeneficiaryAddressSchema = typeof BeneficiaryAddressSchema.infer

export const BankCountryCodeSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .describe(
    'The country of the bank, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
  )

export type BankCountryCodeSchema = typeof BankCountryCodeSchema.infer

export const PaymentSystemSchema = type(
  "'chaps' | 'bacs' | 'faster_payments' | 'sepa' | 'swift' | 'ach' | 'elixir' | 'sorbnet' | 'nics' | 'rix' | 'sumclearing'",
).describe('Indicates the payment scheme used to execute transactions.')

export type PaymentSystemSchema = typeof PaymentSystemSchema.infer

export const EstimatedTimeSchema = type({
  unit: type("'days' | 'hours'").describe(
    'The estimated time unit of the inbound transfer of the funds.',
  ),
  'min?': type('number.integer').describe('The minimum time estimate.'),
  'max?': type('number.integer').describe('The maximum time estimate.'),
}).describe(
  'The estimated time of the inbound transfer of the funds, i.e. when we expect the recipient to receive the transfer.',
)

export type EstimatedTimeSchema = typeof EstimatedTimeSchema.infer

export const AccountBankDetailsItemSchema = type({
  'iban?': type('string').describe('The IBAN number.'),
  'bic?': type('string').describe('The BIC number, also known as SWIFT code.'),
  'account_no?': type('string').describe('The account number.'),
  'sort_code?': type('string').describe('The sort code of the account.'),
  'routing_number?': type('string').describe('The routing number of the account.'),
  beneficiary: type('string').describe('The name of the counterparty.'),
  beneficiary_address: BeneficiaryAddressSchema,
  'bank_country?': BankCountryCodeSchema,
  'pooled?': type('boolean').describe('Indicates whether the account address is pooled or unique.'),
  'unique_reference?': type('string').describe('The reference of the pooled account.'),
  schemes: type(PaymentSystemSchema)
    .array()
    .describe('The schemes that are available for this currency account.'),
  estimated_time: EstimatedTimeSchema,
}).describe('')

export type AccountBankDetailsItemSchema = typeof AccountBankDetailsItemSchema.infer

export const AccountBankDetailsItemsSchema = type(AccountBankDetailsItemSchema)
  .array()
  .describe('Indicates the payment scheme used to execute transactions.')

export type AccountBankDetailsItemsSchema = typeof AccountBankDetailsItemsSchema.infer

export const AccountNameValidationReasonUKSchema = type({
  'type?': type("'uk_cop' | 'eu_cop' | 'ro_cop' | 'au_cop'").describe(
    'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor UK, the values is: `uk_cop`.',
  ),
  'code?': type(
    "'close_match' | 'individual_account_name_matched' | 'company_account_name_matched' | 'individual_account_close_match' | 'company_account_close_match' | 'not_matched' | 'account_does_not_exist' | 'account_switched' | 'cannot_be_checked'",
  ).describe(
    "The reason code.\nPossible values for UK:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name, the account type is correct. The actual name is returned. |\n| **`individual_account_name_matched`** | The names match but the counterparty is an individual, not a business. |\n| **`company_account_name_matched`** | The names match but the counterparty is a business, not an individual. |\n| **`individual_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect – the counterparty is an individual, not a business. The actual name is returned. |\n| **`company_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect - the counterparty is a business, not an individual. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
  ),
}).describe(
  'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
)

export type AccountNameValidationReasonUKSchema = typeof AccountNameValidationReasonUKSchema.infer

export const AccountNameValidationReasonAUSchema = type({
  'type?': type("'uk_cop' | 'eu_cop' | 'ro_cop' | 'au_cop'").describe(
    'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor AU, the value is: `au_cop`.',
  ),
  'code?': type(
    "'close_match' | 'individual_account_name_matched' | 'company_account_name_matched' | 'individual_account_close_match' | 'company_account_close_match' | 'not_matched' | 'account_does_not_exist' | 'account_switched' | 'cannot_be_checked'",
  ).describe(
    "The reason code.\nPossible values for AU:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** (business accounts): | The provided name is similar to the account name. The actual name is returned. Mismatched account type is corrected. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
  ),
}).describe(
  'A code which explains why a given result was returned, and the service that returned it.\nIn some cases, it may provide more details about the result.',
)

export type AccountNameValidationReasonAUSchema = typeof AccountNameValidationReasonAUSchema.infer

export const AccountNameValidationReasonROSchema = type({
  'type?': type("'uk_cop' | 'eu_cop' | 'ro_cop' | 'au_cop'").describe(
    'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor RO, the value is: `ro_cop`.',
  ),
  'code?': type(
    "'close_match' | 'individual_account_name_matched' | 'company_account_name_matched' | 'individual_account_close_match' | 'company_account_close_match' | 'not_matched' | 'account_does_not_exist' | 'account_switched' | 'cannot_be_checked'",
  ).describe(
    'The reason code.\nPossible values for RO:\n\n| Value | Description |\n| --- | --- |\n| **`cannot_be_checked`** | The account cannot be checked. |',
  ),
}).describe(
  'A code which explains why a given result was returned, and the service that returned it.',
)

export type AccountNameValidationReasonROSchema = typeof AccountNameValidationReasonROSchema.infer

export const AccountNameValidationReasonEURSchema = type({
  'type?': type("'uk_cop' | 'eu_cop' | 'ro_cop' | 'au_cop'").describe(
    'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor EUR, the value is: `eu_cop`.',
  ),
  'code?': type(
    "'close_match' | 'individual_account_name_matched' | 'company_account_name_matched' | 'individual_account_close_match' | 'company_account_close_match' | 'not_matched' | 'account_does_not_exist' | 'account_switched' | 'cannot_be_checked'",
  ).describe(
    "The reason code.\nPossible values for EUR:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
  ),
}).describe(
  'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
)

export type AccountNameValidationReasonEURSchema = typeof AccountNameValidationReasonEURSchema.infer

export const AmountSchema = type('number').describe('The amount of money.')

export type AmountSchema = typeof AmountSchema.infer

export const CurrencySchema = type('string')
  .and(/^[A-Z]{3}$/)
  .describe('[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.')

export type CurrencySchema = typeof CurrencySchema.infer

export const AmountWithCurrencySchema = type({
  'amount?': type('number').describe('The amount of the transaction.'),
  'currency?': CurrencySchema,
}).describe('')

export type AmountWithCurrencySchema = typeof AmountWithCurrencySchema.infer

export const UpdateCounterpartyPaymentMethodAddressSchema = type({
  street_line1: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Street line 1 information.'),
  'street_line2?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Street line 2 information.'),
  'region?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the region (state or province), for example, Ontario for Canada.'),
  city: type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the city.'),
  country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      'The country of the counterparty, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    ),
  postcode: type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('The postcode of the counterparty address.'),
}).describe(
  "The updated address for the counterparty's payment method. All required fields must be provided.",
)

export type UpdateCounterpartyPaymentMethodAddressSchema =
  typeof UpdateCounterpartyPaymentMethodAddressSchema.infer

export const UpdateCounterpartyPaymentMethodRequestSchema = type({
  address: UpdateCounterpartyPaymentMethodAddressSchema,
}).describe("The request body for updating a counterparty's payment method address.")

export type UpdateCounterpartyPaymentMethodRequestSchema =
  typeof UpdateCounterpartyPaymentMethodRequestSchema.infer

export const BusinessMerchantCategorySchema = type.enumerated(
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
)

export type BusinessMerchantCategorySchema = typeof BusinessMerchantCategorySchema.infer

export const CardInvitationIdSchema = type('string.uuid').describe('The ID of the card invitation.')

export type CardInvitationIdSchema = typeof CardInvitationIdSchema.infer

export const CardInvitationStateSchema = type(
  "'created' | 'expired' | 'failed' | 'redeemed'",
).describe(
  'The current state of the card invitation:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | Invitation has been created but not yet claimed. |\n| **`expired`** | Invitation has expired due to expiry date being reached or manual cancellation. |\n| **`failed`** | Invitation claim attempt failed. |\n| **`redeemed`** | Invitation has been successfully claimed. |\n\nTo learn more about card invitation lifecycle, see the guide: [Manage card invitations → Card invitation state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state).',
)

export type CardInvitationStateSchema = typeof CardInvitationStateSchema.infer

export const CardInvitationCreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time the card invitation was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
)

export type CardInvitationCreatedAtSchema = typeof CardInvitationCreatedAtSchema.infer

export const CardInvitationUpdatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time the card invitation was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
)

export type CardInvitationUpdatedAtSchema = typeof CardInvitationUpdatedAtSchema.infer

export const CardInvitationExpiryDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time after which this card invitation expires if not claimed or cancelled before then.\nSpecified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n:::note\nOnly returned for invitations in state `created`.\n:::tip\nFor other states, to find out when a card invitation transitioned to its [final state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state), check the `updated_at` value. \n:::',
)

export type CardInvitationExpiryDateSchema = typeof CardInvitationExpiryDateSchema.infer

export const CardInvitationCardIdSchema = type('string.uuid').describe(
  'The ID of the card issued after this invitation was claimed. \n:::note\nOnly returned for invitations in state `redeemed`.\n:::\n',
)

export type CardInvitationCardIdSchema = typeof CardInvitationCardIdSchema.infer

export const CardInvitationCreatedHolderIdSchema = type('string.uuid').describe(
  'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.',
)

export type CardInvitationCreatedHolderIdSchema = typeof CardInvitationCreatedHolderIdSchema.infer

export const CardInvitationHolderIdSchema = type('string.uuid').describe(
  'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.\n\n:::note\nIf the team member has been deleted since the invitation was created, the `holder_id` is not returned.\n:::',
)

export type CardInvitationHolderIdSchema = typeof CardInvitationHolderIdSchema.infer

export const CardInvitationVirtualSchema = type('boolean').describe(
  'Specifies whether the issued card will be a virtual (`true`) or physical (`false`) one.',
)

export type CardInvitationVirtualSchema = typeof CardInvitationVirtualSchema.infer

export const CardInvitationLabelSchema = type('string').describe('The label of the card.')

export type CardInvitationLabelSchema = typeof CardInvitationLabelSchema.infer

export const SpendingPeriodSchemaSchema = type('unknown | unknown')

export type SpendingPeriodSchemaSchema = typeof SpendingPeriodSchemaSchema.infer

export const CardInvitationSpendingPeriodSchema = SpendingPeriodSchemaSchema.describe(
  "The controls for the card's spending period.\n\nThey specify the dates when the card will become available or unavailable for spending, and define what happens after the end date.",
)

export type CardInvitationSpendingPeriodSchema = typeof CardInvitationSpendingPeriodSchema.infer

export const CardInvitationCategoriesSchema = type(BusinessMerchantCategorySchema)
  .array()
  .describe(
    'The list of merchant categories that will be available for card spending.             \nIf this parameter is not specified, categories are not restricted.',
  )

export type CardInvitationCategoriesSchema = typeof CardInvitationCategoriesSchema.infer

export const CardInvitationCountriesSchema = type(type('string').and(/^[A-Z]{2}$/))
  .array()
  .describe(
    'The list of countries where the team member will be able to use the card.\nSpecified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  )

export type CardInvitationCountriesSchema = typeof CardInvitationCountriesSchema.infer

export const CardInvitationAccountsSchema = type('string.uuid[]').describe(
  'The list of accounts that will be linked to the card.',
)

export type CardInvitationAccountsSchema = typeof CardInvitationAccountsSchema.infer

export const TransactionLimitCurrencySchema = type('string')
  .and(/^[A-Z]{3}$/)
  .describe(
    'The currency of the spending limit, provided as [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code in upper case.',
  )

export type TransactionLimitCurrencySchema = typeof TransactionLimitCurrencySchema.infer

export const SpendingLimitSingleTransactionSchema = type({
  amount: type('number').describe('The value of the spending limit.'),
  currency: TransactionLimitCurrencySchema,
}).describe('The limit for a single transaction.')

export type SpendingLimitSingleTransactionSchema = typeof SpendingLimitSingleTransactionSchema.infer

export const SpendingLimitPeriodicSchema = type({
  amount: type('number').describe('The value of the spending limit.'),
  currency: TransactionLimitCurrencySchema,
}).describe('The limit for transactions within a given period.')

export type SpendingLimitPeriodicSchema = typeof SpendingLimitPeriodicSchema.infer

export const SpendingLimitsSchemaSchema = type({
  'single?': SpendingLimitSingleTransactionSchema.describe('The limit for a single transaction.'),
  'day?': SpendingLimitPeriodicSchema.describe('The daily limit for transactions.'),
  'week?': SpendingLimitPeriodicSchema.describe('The weekly limit for transactions.'),
  'month?': SpendingLimitPeriodicSchema.describe('The monthly limit for transactions.'),
  'quarter?': SpendingLimitPeriodicSchema.describe('The quarterly limit for transactions.'),
  'year?': SpendingLimitPeriodicSchema.describe('The yearly limit for transactions.'),
  'all_time?': SpendingLimitPeriodicSchema.describe('The all-time limit for transactions.'),
})

export type SpendingLimitsSchemaSchema = typeof SpendingLimitsSchemaSchema.infer

export const MerchantControlsSchemaSchema = type({
  control_type: type("'block' | 'allow'").describe(
    'The type of control to apply.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`allow`** | Permits only the specified merchants. |\n| **`block`** | Blocks the specified merchants. |',
  ),
  merchant_ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 20'))
    .describe(
      'The list of IDs of merchants to which the control applies.\n\n:::tip\nTo find merchant IDs, check transaction details (→ `merchant.id`).\nYou can fetch transaction details for a [specific transaction](https://developer.revolut.com/docs/api/business#get-transaction#response) or for [all transactions](https://developer.revolut.com/docs/api/business#get-transactions#response).\n:::',
    ),
}).describe('The merchant-level controls for card spending.')

export type MerchantControlsSchemaSchema = typeof MerchantControlsSchemaSchema.infer

export const MccControlTypeSchema = type("'allow'").describe('The type of control to apply.')

export type MccControlTypeSchema = typeof MccControlTypeSchema.infer

export const MccsSchema = type(
  type(
    type('string')
      .and(/^[0-9]{4}$/)
      .describe(
        'A 4-digit [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category code.',
      ),
  ).array(),
)
  .and(type('1 <= unknown[] <= 100'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe(
    'The list of [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes to which the control applies.',
  )

export type MccsSchema = typeof MccsSchema.infer

export const MccControlsSchemaSchema = type({
  control_type: MccControlTypeSchema,
  mccs: MccsSchema,
}).describe(
  'The MCC controls for card spending.\nThey restrict card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
)

export type MccControlsSchemaSchema = typeof MccControlsSchemaSchema.infer

export const CardInvitationCreatedResponseSchema = type({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  'expiry_date?': CardInvitationExpiryDateSchema,
  'holder_id?': CardInvitationCreatedHolderIdSchema,
  virtual: CardInvitationVirtualSchema,
  'label?': CardInvitationLabelSchema,
  'spending_limits?': SpendingLimitsSchemaSchema,
  'spending_period?': CardInvitationSpendingPeriodSchema,
  'categories?': CardInvitationCategoriesSchema,
  'merchant_controls?': MerchantControlsSchemaSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardInvitationCountriesSchema,
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationCreatedResponseSchema = typeof CardInvitationCreatedResponseSchema.infer

export const SpendProgramSchema = type({
  label: type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The name of the spend program.'),
}).describe(
  'The [spend program](https://help.revolut.com/business/help/making-paymentsbusiness/spend-controls/setting-card-presets-for-my-team-members/) assigned to the card.\n:::note\nTo use this property, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
)

export type SpendProgramSchema = typeof SpendProgramSchema.infer

export const CardInvitationUpdatedResponseSchema = type({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  'expiry_date?': CardInvitationExpiryDateSchema,
  'holder_id?': CardInvitationCreatedHolderIdSchema,
  virtual: CardInvitationVirtualSchema,
  'label?': CardInvitationLabelSchema,
  'spend_program?': SpendProgramSchema,
  'spending_limits?': SpendingLimitsSchemaSchema,
  'spending_period?': CardInvitationSpendingPeriodSchema,
  'categories?': CardInvitationCategoriesSchema,
  'merchant_controls?': MerchantControlsSchemaSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardInvitationCountriesSchema,
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationUpdatedResponseSchema = typeof CardInvitationUpdatedResponseSchema.infer

export const CardInvitationResponseSchema = type({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  'expiry_date?': CardInvitationExpiryDateSchema,
  'card_id?': CardInvitationCardIdSchema,
  'holder_id?': CardInvitationHolderIdSchema,
  virtual: CardInvitationVirtualSchema,
  'label?': CardInvitationLabelSchema,
  'spend_program?': SpendProgramSchema,
  'spending_limits?': SpendingLimitsSchemaSchema,
  'spending_period?': CardInvitationSpendingPeriodSchema,
  'categories?': CardInvitationCategoriesSchema,
  'merchant_controls?': MerchantControlsSchemaSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardInvitationCountriesSchema,
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationResponseSchema = typeof CardInvitationResponseSchema.infer

export const CardInvitationsResponseSchema = type(CardInvitationResponseSchema)
  .array()
  .describe('A list of card invitations')

export type CardInvitationsResponseSchema = typeof CardInvitationsResponseSchema.infer

export const CardIdSchema = type('string.uuid').describe('The ID of the card.')

export type CardIdSchema = typeof CardIdSchema.infer

export const CardHolderIdSchema = type('string.uuid').describe(
  'The ID of the team member who is the holder of the card.\nIf the card belongs to the business, this will be empty.\n\nFor more information, see the guides: [Manage Cards - Create a virtual card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#create-a-virtual-card).',
)

export type CardHolderIdSchema = typeof CardHolderIdSchema.infer

export const CardContactSchema = type('string.uuid').describe("One of the card's contacts.")

export type CardContactSchema = typeof CardContactSchema.infer

export const CardContactsSchema = type(type(CardContactSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe(
    'The list of contacts for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).',
  )

export type CardContactsSchema = typeof CardContactsSchema.infer

export const CardCreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time the card was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
)

export type CardCreatedAtSchema = typeof CardCreatedAtSchema.infer

export const CardUpdatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time the card was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
)

export type CardUpdatedAtSchema = typeof CardUpdatedAtSchema.infer

export const CardProductSchema = type({
  code: type('string').describe('The code of the card product.'),
}).describe(
  'The card product offered by the card provider for this card.\nIn other words, the program that the card was issued under.\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
)

export type CardProductSchema = typeof CardProductSchema.infer

export const CardVirtualSchema = type('boolean').describe(
  'Specifies whether the card is virtual (`true`) or physical (`false`).',
)

export type CardVirtualSchema = typeof CardVirtualSchema.infer

export const CardLastDigitsSchema = type('string')
  .and(/^[0-9]{4}$/)
  .describe("The last 4 digits of the card's PAN.")

export type CardLastDigitsSchema = typeof CardLastDigitsSchema.infer

export const CardExpirySchema = type('string')
  .and(/^(0[1-9]|1[0-2])\/[0-9]{4}$/)
  .describe('The card expiration date.')

export type CardExpirySchema = typeof CardExpirySchema.infer

export const CardLabelSchema = type('string').describe('The label of the card.')

export type CardLabelSchema = typeof CardLabelSchema.infer

export const CardReferenceSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The name of the card reference.\nMust be unique.'),
  value: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The value for this reference.'),
}).describe(
  'Reference for the card.\nOne of the name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, the new references are only applied to future transactions.\nExisting transaction are not affected.\n:::',
)

export type CardReferenceSchema = typeof CardReferenceSchema.infer

export const CardReferencesSchema = type(type(CardReferenceSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe(
    'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present).\n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions.\nExisting transaction are not affected.\n:::',
  )

export type CardReferencesSchema = typeof CardReferencesSchema.infer

export const CardStateSchema = type(
  "'created' | 'pending' | 'active' | 'frozen' | 'locked'",
).describe(
  "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
)

export type CardStateSchema = typeof CardStateSchema.infer

export const CardCanBeUnlockedSchema = type('boolean').describe(
  "Returned for locked cards (`state=locked`).\nIndicates whether the card can be [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) manually (via API or in-app).\nIf `true`, you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock the card.\n\n:::info\nCards can be locked for various reasons.\nFor example, a card can be locked by the user, due to spending period settings, or automatically by the system.\nOnly certain types of lock can be lifted manually.\n:::",
)

export type CardCanBeUnlockedSchema = typeof CardCanBeUnlockedSchema.infer

export const CardSpendingPeriodSchema = SpendingPeriodSchemaSchema.describe(
  "The controls for the card's spending period.\n\nThey specify the dates when the card becomes available or unavailable for spending, and define what happens after the end date.",
)

export type CardSpendingPeriodSchema = typeof CardSpendingPeriodSchema.infer

export const CardBusinessMerchantCategoriesSchema = type(BusinessMerchantCategorySchema)
  .array()
  .describe(
    'The list of merchant categories that are available for card spending. If not specified, categories are not restricted.',
  )

export type CardBusinessMerchantCategoriesSchema = typeof CardBusinessMerchantCategoriesSchema.infer

export const CardMerchantControlsSchema = MerchantControlsSchemaSchema.describe(
  'The merchant-level controls for card spending.\n\nThey block or allow the card to only transact with specific merchants.',
)

export type CardMerchantControlsSchema = typeof CardMerchantControlsSchema.infer

export const CardCountriesSchema = type(type('string').and(/^[A-Z]{2}$/))
  .array()
  .describe(
    'The list of countries where the card can be used, specified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  )

export type CardCountriesSchema = typeof CardCountriesSchema.infer

export const CardAccountsSchema = type('string.uuid[]').describe('The list of linked accounts.')

export type CardAccountsSchema = typeof CardAccountsSchema.infer

export const CardCreatedResponseSchema = type({
  id: CardIdSchema,
  'holder_id?': CardHolderIdSchema,
  'contact_ids?': CardContactsSchema,
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  'product?': CardProductSchema,
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  'label?': CardLabelSchema,
  'references?': CardReferencesSchema,
  state: CardStateSchema.describe('The state that the card is in.'),
  'can_be_unlocked?': CardCanBeUnlockedSchema,
  'spending_limits?': SpendingLimitsSchemaSchema,
  'spending_period?': CardSpendingPeriodSchema,
  'categories?': CardBusinessMerchantCategoriesSchema,
  'merchant_controls?': CardMerchantControlsSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardCountriesSchema,
  accounts: CardAccountsSchema,
})

export type CardCreatedResponseSchema = typeof CardCreatedResponseSchema.infer

export const CardResponseSchema = type({
  id: CardIdSchema,
  'holder_id?': CardHolderIdSchema,
  'contact_ids?': CardContactsSchema,
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  'product?': CardProductSchema,
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  'label?': CardLabelSchema,
  'references?': CardReferencesSchema,
  state: CardStateSchema,
  'can_be_unlocked?': CardCanBeUnlockedSchema,
  'spend_program?': SpendProgramSchema,
  'spending_limits?': SpendingLimitsSchemaSchema,
  'spending_period?': CardSpendingPeriodSchema,
  'categories?': CardBusinessMerchantCategoriesSchema,
  'merchant_controls?': CardMerchantControlsSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardCountriesSchema,
  accounts: CardAccountsSchema,
})

export type CardResponseSchema = typeof CardResponseSchema.infer

export const CardsResponseSchema = type(CardResponseSchema).array().describe('A list of cards.')

export type CardsResponseSchema = typeof CardsResponseSchema.infer

export const CardTerminatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time the card was terminated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only returned for cards in the `terminated` state. This is distinct from `updated_at`, as a terminated card can still have updates after termination.',
)

export type CardTerminatedAtSchema = typeof CardTerminatedAtSchema.infer

export const CardStateWithTerminatedSchema = type(
  "'created' | 'pending' | 'active' | 'frozen' | 'locked' | 'terminated'",
).describe(
  "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n| **`terminated`** | The card is terminated and cannot be used. This is a final state and cannot be reversed. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
)

export type CardStateWithTerminatedSchema = typeof CardStateWithTerminatedSchema.infer

export const SpendingLimitPeriodicWithUsageSchema = type(SpendingLimitPeriodicSchema)
  .and(
    type({
      'usage?': type('number >= 0').describe(
        'The amount used within the current spending-limit period, in the same currency and decimal representation as `amount`. Returned only when usage data is available.',
      ),
    }),
  )
  .describe(
    'The limit for transactions within a given period, including spending limit utilisation.',
  )

export type SpendingLimitPeriodicWithUsageSchema = typeof SpendingLimitPeriodicWithUsageSchema.infer

export const SpendingLimitsWithUsageSchema = type({
  'single?': SpendingLimitSingleTransactionSchema.describe('The limit for a single transaction.'),
  'day?': SpendingLimitPeriodicWithUsageSchema.describe('The daily limit for transactions.'),
  'week?': SpendingLimitPeriodicWithUsageSchema.describe('The weekly limit for transactions.'),
  'month?': SpendingLimitPeriodicWithUsageSchema.describe('The monthly limit for transactions.'),
  'quarter?': SpendingLimitPeriodicWithUsageSchema.describe(
    'The quarterly limit for transactions.',
  ),
  'year?': SpendingLimitPeriodicWithUsageSchema.describe('The yearly limit for transactions.'),
  'all_time?': SpendingLimitPeriodicWithUsageSchema.describe(
    'The all-time limit for transactions.',
  ),
}).describe(
  'All spending limits set for the card, including spending limit utilisation for periodic limits.',
)

export type SpendingLimitsWithUsageSchema = typeof SpendingLimitsWithUsageSchema.infer

export const CardResponseWithTerminatedSchema = type({
  id: CardIdSchema,
  'holder_id?': CardHolderIdSchema,
  'contact_ids?': CardContactsSchema,
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  'terminated_at?': CardTerminatedAtSchema,
  'product?': CardProductSchema,
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  'label?': CardLabelSchema,
  'references?': CardReferencesSchema,
  state: CardStateWithTerminatedSchema,
  'can_be_unlocked?': CardCanBeUnlockedSchema,
  'spend_program?': SpendProgramSchema,
  'spending_limits?': SpendingLimitsWithUsageSchema,
  'spending_period?': CardSpendingPeriodSchema,
  'categories?': CardBusinessMerchantCategoriesSchema,
  'merchant_controls?': CardMerchantControlsSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardCountriesSchema,
  accounts: CardAccountsSchema,
})

export type CardResponseWithTerminatedSchema = typeof CardResponseWithTerminatedSchema.infer

export const CategorySchema = type({
  id: type('string.uuid').describe('The ID of the accounting category.'),
  name: type('string').describe('The name of the accounting category.'),
  'code?': type('string').describe('The code of the accounting category.'),
}).describe(
  'The [accounting category](https://developer.revolut.com/docs/api/business#delete-accounting-category) of the expense split.',
)

export type CategorySchema = typeof CategorySchema.infer

export const ChargeBearerSchema = type("'shared' | 'debtor' | 'prefer_debtor'").describe(
  "The party to which any transaction fees are charged if the resulting transaction route has associated fees: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n| **`prefer_debtor`** | Selects the SWIFT **OUR** option when available. If the payment doesn't offer the OUR option, this value is ignored and the default fee handling applies — no error `3287` is returned. |\n\n:::note\nSome transactions with fees might not support forced charge bearer selection.\nIf this is the case, the request will return an error.\nThis does **not** apply to `prefer_debtor`, which falls back to default if `debtor` is not available.\n:::",
)

export type ChargeBearerSchema = typeof ChargeBearerSchema.infer

export const ProfileTypeSchema = type("'personal' | 'business'").describe(
  'The type of the counterparty.\nIndicates whether the recipient is an individual or a company.',
)

export type ProfileTypeSchema = typeof ProfileTypeSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .describe(
    "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
  )

export type CountryCodeSchema = typeof CountryCodeSchema.infer

export const CounterpartyAddressSchema = type({
  'street_line1?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Street line 1 information.'),
  'street_line2?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Street line 2 information.'),
  'region?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the region (state or province), for example, Ontario for Canada.'),
  'city?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the city.'),
  country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    ),
  'postcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('The postcode of the counterparty address.'),
}).describe("The address of the counterparty's account.")

export type CounterpartyAddressSchema = typeof CounterpartyAddressSchema.infer

export const CounterpartyAccountSchema = type({
  id: type('string.uuid').describe("The ID of the counterparty's account."),
  'name?': type('string').describe('The name of the counterparty.'),
  'bank_country?': BankCountryCodeSchema,
  currency: AccountCurrencySchema,
  type: type("'revolut' | 'external'").describe('Indicates the type of account.'),
  'account_no?': type('string').describe('The bank account number of the counterparty.'),
  'iban?': type('string').describe("The IBAN number of the counterparty's account if applicable."),
  'sort_code?': type('string').describe(
    "The sort code of the counterparty's account if applicable.",
  ),
  'routing_number?': type('string').describe(
    "The routing number of the counterparty's account if applicable.",
  ),
  'bic?': type('string').describe("The BIC number of the counterparty's account if applicable."),
  'clabe?': type('string').describe(
    "The CLABE number of the counterparty's account if applicable.",
  ),
  'ifsc?': type('string').describe("The IFSC number of the counterparty's account if applicable."),
  'bsb_code?': type('string').describe(
    "The BSB number of the counterparty's account if applicable.",
  ),
  'route?': type("'ach' | 'fedwire' | 'swift'").describe(
    'Routing method for US/USD transfers. Defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses.',
  ),
  'bank_number?': type('string').describe(
    'Brazilian bank identification code (COMPE). Returned for BR counterparties.',
  ),
  'branch_code?': type('string').describe(
    'Brazilian branch (agência) code. Returned for BR counterparties.',
  ),
  'account_type?': type("'checking' | 'savings'").describe(
    'Bank account type. Returned for BR, CO, and CL counterparties. Defaults to `checking` for US ACH transfers.',
  ),
  'tax_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'Tax identification number.\nRouted based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
    ),
  'national_id?': type('string').describe(
    'National identification number.\nSpecifies Colombian Cédula de Ciudadanía when `bank_country` is `CO` and `profile_type` is `personal`.',
  ),
  'phone?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |',
    ),
  'business_registration_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Company registration number. Used for business LK counterparties.'),
  'recipient_charges?': type("'no' | 'expected'").describe(
    'Indicates the possibility of the recipient charges.\n\n:::warning\nThis field is deprecated and should be disregarded.\nIt is returned for legacy purposes only.\n:::',
  ),
  'address?': CounterpartyAddressSchema,
})

export type CounterpartyAccountSchema = typeof CounterpartyAccountSchema.infer

export const CountryCodeCardSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .describe(
    'The country of the card issuer, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
  )

export type CountryCodeCardSchema = typeof CountryCodeCardSchema.infer

export const CounterpartyCardSchema = type({
  id: type('string.uuid').describe("The ID of the counterparty's card."),
  name: type('string').describe('The name of the counterparty.'),
  last_digits: type('string').describe('The last four digits of the card number.'),
  scheme: type("'visa' | 'mastercard'").describe('The card brand.'),
  country: CountryCodeCardSchema,
  currency: CurrencySchema,
})

export type CounterpartyCardSchema = typeof CounterpartyCardSchema.infer

export const CounterpartySchema = type({
  id: type('string.uuid').describe('The ID of the counterparty.'),
  name: type('string').describe('The name of the counterparty.'),
  'revtag?': type('string').describe(
    'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty.',
  ),
  'profile_type?': ProfileTypeSchema,
  'country?': CountryCodeSchema,
  state: type("'created' | 'draft' | 'deleted'").describe(
    'Indicates the state of the counterparty.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the counterparty was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the counterparty was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'accounts?': type(CounterpartyAccountSchema)
    .array()
    .describe('The list of public accounts associated with this counterparty.'),
  'cards?': type(CounterpartyCardSchema)
    .array()
    .describe('The list of cards associated with this counterparty.'),
})

export type CounterpartySchema = typeof CounterpartySchema.infer

export const CounterpartiesSchema = type(CounterpartySchema).array()

export type CounterpartiesSchema = typeof CounterpartiesSchema.infer

export const CounterpartyErrorParamsSchema = type({
  'counterparty_id?': type('string.uuid').describe(
    'The ID of the Revolut counterparty (i.e. internal counterparty) that already exists.',
  ),
}).describe('Additional parameters related to the error.')

export type CounterpartyErrorParamsSchema = typeof CounterpartyErrorParamsSchema.infer

export const CounterpartyErrorSchema = type({
  code: type('number.integer').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
  'params?': CounterpartyErrorParamsSchema,
})

export type CounterpartyErrorSchema = typeof CounterpartyErrorSchema.infer

export const CountryCodeMerchantSchema = type('string')
  .and(/^[A-Z]{2,3}$/)
  .describe(
    'The bank country of the merchant, provided as an [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\nTypically 3 letters, though in some cases, card networks might provide it as a 2-letter code.',
  )

export type CountryCodeMerchantSchema = typeof CountryCodeMerchantSchema.infer

export const CreateAccountingCategoryRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The full name for the accounting category.'),
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The code name for the accounting category.'),
  'default_tax_rate_id?': type('string.uuid').describe(
    'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
  ),
}).describe('The accounting category to create.')

export type CreateAccountingCategoryRequestSchema =
  typeof CreateAccountingCategoryRequestSchema.infer

export const CounterpartyCountrySchema = type({
  country: BankCountryCodeSchema,
  currencies: type(CurrencySchema)
    .array()
    .describe('The currencies available for counterparty creation in this country.'),
}).describe('A supported bank country with its available currencies.')

export type CounterpartyCountrySchema = typeof CounterpartyCountrySchema.infer

export const CounterpartyCountriesResponseSchema = type({
  countries: type(CounterpartyCountrySchema)
    .array()
    .describe('A list of supported bank countries.'),
}).describe('The response containing supported bank countries and their available currencies.')

export type CounterpartyCountriesResponseSchema = typeof CounterpartyCountriesResponseSchema.infer

export const CounterpartyRequirementsFieldRegexSchema = type({
  pattern: type('string').describe('The regex pattern the field value must match.'),
  description: type('string').describe('A human-readable description of the regex constraint.'),
}).describe('Regular expression validation rules.')

export type CounterpartyRequirementsFieldRegexSchema =
  typeof CounterpartyRequirementsFieldRegexSchema.infer

export const CounterpartyRequirementsFieldOptionSchema = type({
  value: type('string').describe('The accepted value to be passed to the API.'),
  'default?': type('boolean').describe(
    'Indicates the default option for the field if there is one.',
  ),
}).describe('An allowed value option for the field.')

export type CounterpartyRequirementsFieldOptionSchema =
  typeof CounterpartyRequirementsFieldOptionSchema.infer

export const CounterpartyRequirementsFieldSchema = type({
  name: type('string').describe(
    'The name of the field to be provided in the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty) request body. \nMatches the field names in the Create a counterparty endpoint exactly (e.g. `first_name`, `last_name`, `tax_id`, `route`, `account_type`).',
  ),
  required: type('boolean').describe(
    'Indicates whether this field must be provided when creating the counterparty.',
  ),
  'regex?': CounterpartyRequirementsFieldRegexSchema,
  'options?': type(CounterpartyRequirementsFieldOptionSchema)
    .array()
    .describe(
      'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
    ),
}).describe('Represents a contextual field and its rules.')

export type CounterpartyRequirementsFieldSchema = typeof CounterpartyRequirementsFieldSchema.infer

export const CounterpartyRequirementsResponseSchema = type({
  fields: type(CounterpartyRequirementsFieldSchema)
    .array()
    .describe(
      'A list of applicable and conditionally required fields for the specific counterparty context.',
    ),
}).describe('The response containing applicable counterparty fields and their validation rules.')

export type CounterpartyRequirementsResponseSchema =
  typeof CounterpartyRequirementsResponseSchema.infer

export const IndividualNameSchema = type({
  'first_name?': type('string').describe('The first name of the individual counterparty.'),
  'last_name?': type('string').describe('The last name of the individual counterparty.'),
}).describe(
  'The name of the counterparty, provided when the counterparty is an **individual** (personal account type) and is **not** being added via Revtag.\n\nIf specified, `company_name` and `name` must be empty.',
)

export type IndividualNameSchema = typeof IndividualNameSchema.infer

export const CreateCounterpartyRequestSchema = type({
  'profile_type?': type("'personal' | 'business'").describe(
    'The type of the Revolut profile.\nIndicates whether the counterparty is a personal or business account.\nProvide it when adding a Revolut counterparty via Revtag.',
  ),
  'revtag?': type('string').describe(
    'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty to add.',
  ),
  'name?': type('string').describe(
    "The name of the counterparty, provided when the counterparty is being added via **Revtag**.\n\nIf specified, `individual_name` and `company_name` must be empty.\n\n:::note\nThe name that you provide must match or closely match the actual name associated with the account that you're trying to add.\nOtherwise, the creation fails and a `404` error is returned.\n:::\n",
  ),
  'company_name?': type('string').describe(
    'The name of the counterparty, provided when the counterparty is a **company** (business account type) and is **not** being added via Revtag.\n\nIf specified, `individual_name` and `name` must be empty.\n\n:::warning\nThe `company_name` must contain at least 2 letters (not just characters).\nFor example, names like `12` will fail validation because they are two characters but not two letters.\n:::',
  ),
  'individual_name?': IndividualNameSchema,
  'bank_country?': BankCountryCodeSchema,
  'currency?': CurrencySchema,
  'account_no?': type('string').describe('The bank account number of the counterparty.'),
  'iban?': type('string').describe(
    "The IBAN number of the counterparty's account. This field is displayed for IBAN countries.",
  ),
  'sort_code?': type('string').describe(
    "The sort code of the counterparty's account. This field is required for GBP accounts.",
  ),
  'routing_number?': type('string').describe(
    "The routing number of the counterparty's account. This field is required for USD accounts.",
  ),
  'bic?': type('string').describe(
    "The BIC number of the counterparty's account. This field is required for non-SEPA IBAN/SWIFT.",
  ),
  'clabe?': type('string').describe(
    "The CLABE number of the counterparty's account. This field is required for SWIFT MX.",
  ),
  'ifsc?': type('string').describe(
    "The IFSC number of the counterparty's account. This field is required for INR accounts.",
  ),
  'bsb_code?': type('string').describe(
    "The BSB number of the counterparty's account. This field is required for AUD accounts.",
  ),
  'address?': BeneficiaryAddressSchema,
  'route?': type("'ach' | 'fedwire' | 'swift'").describe(
    'Routing method for US USD transfers. When omitted, defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses. \n\nRequired when `bank_country` is `US` and the desired routing method differs from the default.',
  ),
  'bank_number?': type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe('Brazilian bank identification code (COMPE). Required for BR counterparties.'),
  'branch_code?': type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('Brazilian branch (agência) code. Required for BR counterparties.'),
  'account_type?': type("'checking' | 'savings'").describe(
    'Bank account type. Defaults to `checking` for US ACH transfers when omitted. \n\nRequired for BR, CO, and CL counterparties.',
  ),
  'tax_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'Tax identification number.\n\nRequired and routed based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
    ),
  'national_id?': type('string').describe(
    'National identification number. Required  when `bank_country` is `CO` and `profile_type` is `personal`, must specify Colombian Cédula de Ciudadanía.',
  ),
  'phone?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n- For internal (Revolut) counterparties: the recipient's Revolut phone number used to look them up.\n- For external counterparties in CO, KR, and LK: the bank account phone number. Required when `bank_country` is `CO`, `KR`, or `LK`.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |",
    ),
  'business_registration_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'Company registration number. Required for business LK counterparties (`profile_type`: `business`).',
    ),
})

export type CreateCounterpartyRequestSchema = typeof CreateCounterpartyRequestSchema.infer

export const CreateLabelRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name for the new label.'),
})

export type CreateLabelRequestSchema = typeof CreateLabelRequestSchema.infer

export const CreateLabelGroupRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name for the new label group.'),
  labels: type(type(CreateLabelRequestSchema).array())
    .and(type('1 <= unknown[] <= 200'))
    .describe(
      'The labels to create in the new group.\n\nThe maximum number of labels you can create for a new group is 200.\nIf you need to add more, you can add them later by [creating new labels individually](https://developer.revolut.com/docs/api/business#create-label).',
    ),
})

export type CreateLabelGroupRequestSchema = typeof CreateLabelGroupRequestSchema.infer

export const PaymentReceiverSchema = type({
  counterparty_id: type('string.uuid').describe('The ID of the receiving counterparty.'),
  'account_id?': type('string.uuid').describe(
    "The ID of the receiving counterparty's account. Used for bank transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the account to which you want to send the money.",
  ),
  'card_id?': type('string.uuid').describe(
    "The ID of the receiving counterparty's card.\nUsed for card transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the card to which you want to send the money.",
  ),
}).describe(
  'The details of the transfer recipient.\n\nIf the counterparty has multiple payment methods available (e.g. 2 accounts, or 1 account and 1 card), you must specify the account (`account_id`) or card (`card_id`) to which you want to transfer the money.',
)

export type PaymentReceiverSchema = typeof PaymentReceiverSchema.infer

export const TransferReasonCodeSchema = type('string').describe(
  'The reason code for the transaction. Transactions to certain countries and currencies might require you to provide a transfer reason. \nYou can check available reason codes with the [`GET /transfer-reasons` operation](https://developer.revolut.com/docs/api/business#get-transfer-reasons).\n\nIf a transfer reason is not required for the given currency and country, this field is ignored.',
)

export type TransferReasonCodeSchema = typeof TransferReasonCodeSchema.infer

export const PaymentRequestSchema = type({
  account_id: type('string.uuid').describe(
    'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
  ),
  receiver: PaymentReceiverSchema,
  amount: type('number > 0').describe('The amount of the payment.'),
  currency: CurrencySchema,
  reference: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
    ),
  'charge_bearer?': type("'shared' | 'debtor'").describe(
    'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
  ),
  'transfer_reason_code?': TransferReasonCodeSchema,
}).describe('The details of the draft payment.')

export type PaymentRequestSchema = typeof PaymentRequestSchema.infer

export const CreatePaymentDraftRequestSchema = type({
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title of the payment draft.'),
  'schedule_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  payments: type(PaymentRequestSchema)
    .array()
    .describe('The details of the payment(s) to be made.'),
})

export type CreatePaymentDraftRequestSchema = typeof CreatePaymentDraftRequestSchema.infer

export const CreatePaymentDraftResponseSchema = type({
  id: type('string').describe('The ID of the payment draft created.'),
})

export type CreatePaymentDraftResponseSchema = typeof CreatePaymentDraftResponseSchema.infer

export const CreatePaymentDraftPaymentResponseSchema = type({
  id: type('string.uuid').describe('The ID of the payment added to the draft.'),
})

export type CreatePaymentDraftPaymentResponseSchema =
  typeof CreatePaymentDraftPaymentResponseSchema.infer

export const PayoutLinkCounterpartyNameSchema = type('string').describe(
  'The name of the counterparty provided by the sender.',
)

export type PayoutLinkCounterpartyNameSchema = typeof PayoutLinkCounterpartyNameSchema.infer

export const PayoutLinkRequestIdSchema = type('string').describe(
  'The ID of the request, provided by the sender.',
)

export type PayoutLinkRequestIdSchema = typeof PayoutLinkRequestIdSchema.infer

export const PayoutLinkAccountIdSchema = type('string.uuid').describe(
  "The ID of the sender's account.",
)

export type PayoutLinkAccountIdSchema = typeof PayoutLinkAccountIdSchema.infer

export const PayoutLinkAmountSchema = type('number').describe(
  'The amount of money to be transferred.\n\n:::note\nThe amount must be between £1 and £2,500, or equivalent in the selected currency.\n:::',
)

export type PayoutLinkAmountSchema = typeof PayoutLinkAmountSchema.infer

export const PayoutMethodSchema = type("'revolut' | 'bank_account' | 'card'").describe(
  'The payout method that the recipient can use to claim the payout.\n\n| Value | Description |\n| --- | --- |\n| **`revolut`** | Revolut peer-to-peer (P2P) transfer |\n| **`bank_account`** | External bank transfer |\n| **`card`** | Card transfer <br /> **Note:** <ul><li>This payout method is available in the UK and the EEA. </li><li>This payout method is not available in Sandbox.</li></ul> |',
)

export type PayoutMethodSchema = typeof PayoutMethodSchema.infer

export const PayoutLinkPayoutMethodsSchema = type(PayoutMethodSchema)
  .array()
  .describe('The list of payout methods that the recipient can use to claim the payout.')

export type PayoutLinkPayoutMethodsSchema = typeof PayoutLinkPayoutMethodsSchema.infer

export const PayoutLinkExpiryPeriodSchema = type(
  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
).describe(
  'The period after which the payout link expires if not claimed before, provided in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\n\nThe default and maximum value is 7 days from the link creation.',
)

export type PayoutLinkExpiryPeriodSchema = typeof PayoutLinkExpiryPeriodSchema.infer

export const CreatePayoutLinkRequestSchema = type({
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  'save_counterparty?': type('boolean').describe(
    "Indicates whether to save the recipient as your counterparty upon link claim.\nIf `false` then the counterparty will not show up on your counterparties list, for example, when you retrieve your counterparties. \nHowever, you will still be able to retrieve this counterparty by its ID.\n\nIf you don't choose to save the counterparty on link creation, you can do it later from your transactions list in the Business app.",
  ),
  request_id: PayoutLinkRequestIdSchema.describe(
    'The ID of the request, provided by the sender.\n\n:::warning\nTo ensure that a link payment is not processed multiple times if there are network or system errors, the same `request_id` should be used for requests related to the same link.\n:::',
  ),
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema,
  reference: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The reference for the payout link.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you or the recipient.',
    ),
  'payout_methods?': PayoutLinkPayoutMethodsSchema,
  'expiry_period?': PayoutLinkExpiryPeriodSchema,
  'transfer_reason_code?': TransferReasonCodeSchema,
})

export type CreatePayoutLinkRequestSchema = typeof CreatePayoutLinkRequestSchema.infer

export const CreateTaxRateRequestSchema = type(AccountingTaxRateSchema).and(
  type('unknown').describe('The tax rate to create.'),
)

export type CreateTaxRateRequestSchema = typeof CreateTaxRateRequestSchema.infer

export const UrlSchema = type('string.url').describe(
  'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
)

export type UrlSchema = typeof UrlSchema.infer

export const WebhookEventTypeSchema = type(
  "'TransactionCreated' | 'TransactionStateChanged' | 'PayoutLinkCreated' | 'PayoutLinkStateChanged'",
).describe('The type of the webhook event to subscribe to.')

export type WebhookEventTypeSchema = typeof WebhookEventTypeSchema.infer

export const CreateWebhookRequestSchema = type({
  url: UrlSchema.describe(
    'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
  ),
  'events?': type(WebhookEventTypeSchema)
    .array()
    .describe(
      "A list of event types to subscribe to.\nIf you don't provide it, you're automatically subscribed to the [default event types](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks#default-event-types).",
    ),
})

export type CreateWebhookRequestSchema = typeof CreateWebhookRequestSchema.infer

export const DepartmentSchema = type({
  id: type('string.uuid').describe('The ID of the department.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the department.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the department was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the department was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type DepartmentSchema = typeof DepartmentSchema.infer

export const ErrorSchema = type({
  code: type('number.integer').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const ErrorWithIdSchema = type({
  error_id: type('string').describe(
    'The ID of the specific error instance. Used for traceability.',
  ),
  code: type('number.integer').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
})

export type ErrorWithIdSchema = typeof ErrorWithIdSchema.infer

export const ErrorWithStatusSchema = type({
  status: type('number.integer').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
}).describe('Error returning a status instead of code.')

export type ErrorWithStatusSchema = typeof ErrorWithStatusSchema.infer

export const ErrorUnauthorizedSchema = ErrorWithStatusSchema.describe(
  'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
)

export type ErrorUnauthorizedSchema = typeof ErrorUnauthorizedSchema.infer

export const ErrorUnprocessableEntitySchema = type({
  'code?': type('number.integer').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
}).describe(
  'Unprocessable entity\n\nReturned, for example, when you try to modify a resource which is not a in state that would allow for modifications, e.g. a card invitation in state `failed`.',
)

export type ErrorUnprocessableEntitySchema = typeof ErrorUnprocessableEntitySchema.infer

export const ExchangePartFromSchema = type({
  account_id: type('string.uuid').describe('The ID of the account to sell currency from.'),
  currency: CurrencySchema,
  'amount?': type('number').describe(
    'The amount of currency.\nSpecify **only** if you want to sell currency.',
  ),
}).describe('The details of the currency to exchange from.')

export type ExchangePartFromSchema = typeof ExchangePartFromSchema.infer

export const ExchangePartToSchema = type({
  account_id: type('string.uuid').describe(
    'The ID of the account to receive exchanged currency into.',
  ),
  currency: CurrencySchema,
  'amount?': type('number').describe(
    'The amount of currency.\nSpecify **only** if you want to buy currency.',
  ),
}).describe('The details of the currency to exchange to.')

export type ExchangePartToSchema = typeof ExchangePartToSchema.infer

export const FeeSchema = type({
  'amount?': type('number').describe('The fee amount.'),
  'currency?': CurrencySchema,
})

export type FeeSchema = typeof FeeSchema.infer

export const ExchangeRateResponseSchema = type({
  from: AmountWithCurrencySchema.describe('The money to sell.'),
  to: AmountWithCurrencySchema.describe('The money to receive.'),
  rate: type('number').describe('The proposed exchange rate.'),
  fee: FeeSchema.describe('The expected fee for the transaction.'),
  rate_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the proposed exchange rate in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type ExchangeRateResponseSchema = typeof ExchangeRateResponseSchema.infer

export const ExchangeReasonSchema = type({
  code: type
    .enumerated(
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
    )
    .describe('Category code of the reason for the exchange.'),
  name: type('string').describe('Category name of the reason for the exchange.'),
})

export type ExchangeReasonSchema = typeof ExchangeReasonSchema.infer

export const ExchangeReasonsSchema = type(ExchangeReasonSchema)
  .array()
  .describe('The list of available exchange reasons.')

export type ExchangeReasonsSchema = typeof ExchangeReasonsSchema.infer

export const ExchangeReasonCodeSchema = type('string').describe(
  'The reason code for the exchange.\nDepending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. \nYou can check available reason codes with the [`GET /exchange-reasons` operation](https://developer.revolut.com/docs/api/business#get-exchange-reasons).\n\nIf an exchange reason is not required, this field is ignored.',
)

export type ExchangeReasonCodeSchema = typeof ExchangeReasonCodeSchema.infer

export const ExchangeRequestSchema = type({
  from: ExchangePartFromSchema,
  to: ExchangePartToSchema,
  'reference?': type('string').describe(
    'The reference for the exchange transaction, provided by you.\nIt helps you to identify the transaction if you want to look it up later.',
  ),
  request_id: type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that an exchange transaction is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transaction.\n:::',
    ),
  'exchange_reason_code?': ExchangeReasonCodeSchema,
}).describe('The exchange information.')

export type ExchangeRequestSchema = typeof ExchangeRequestSchema.infer

export const TransactionStateSchema = type(
  "'created' | 'pending' | 'completed' | 'declined' | 'failed' | 'reverted'",
).describe(
  "Indicates the transaction state.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The transaction has been created and is either processed asynchronously or scheduled for a later time. |\n| **`pending`** | The transaction is pending until it's being processed. If the transfer is made between Revolut accounts, this state is skipped and the transaction is executed instantly. |\n| **`completed`** | The transaction was successful. |\n| **`declined`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, insufficient account balance, wrong receiver information, etc. |\n| **`failed`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc. |\n| **`reverted`** | The transaction was reverted. This can happen for a variety of reasons, for example, the receiver being inaccessible. |",
)

export type TransactionStateSchema = typeof TransactionStateSchema.infer

export const ExchangeResponseSchema = type({
  'id?': type('string.uuid').describe('The ID of the created transaction.'),
  'type?': type('string').describe(
    'The type of the transaction. For money exchange, it is `exchange`.',
  ),
  'reason_code?': type('string').describe(
    'The reason why the transaction was failed or declined.\n\nPresent only when the `state` parameter of the transaction is `declined` or `failed`.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'state?': TransactionStateSchema,
})

export type ExchangeResponseSchema = typeof ExchangeResponseSchema.infer

export const ExpenseStateSchema = type(
  "'missing_info' | 'awaiting_review' | 'rejected' | 'pending_reimbursement' | 'refund_requested' | 'refunded' | 'approved' | 'reverted'",
).describe(
  "Indicates the state of the expense.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`missing_info`** | The expense is missing some required information. This is the initial state of the expense when it's first created. Once the missing information is provided, the expense is ready to be submitted. |\n| **`awaiting_review`** | The expense is awaiting approval before it can be completed. The approver can approve, reject, or request repayment for the expense. It is also possible for the submitter to undo the submission at this stage. |\n| **`rejected`** | The expense has been rejected by the approver. The expense submitter (typically, the payer) should fix the issue that was the reason for the rejection and resubmit the expense. |\n| **`pending_reimbursement`** | The reimbursement request has been approved, and the expense is awaiting reimbursement. This state is possible for reimbursements (transaction type = `External`). |\n| **`refund_requested`** | The expense has been rejected and repayment has been requested.* This state is possible for card transactions. It indicates that following the review, the approver rejected the expense and requested that it be paid back to the business account. This can happen, for example, if an employee accidentally makes a personal purchase with their business card. Once the money has been returned, the **admin** can mark this expense as repaid. |\n| **`refunded`** | The expense has been repaid.* This state indicates that the admin has marked the expense as repaid. |\n| **`approved`** | The expense has been approved and is now completed.* |\n| **`reverted`** | The expense has been reverted. This status indicates that the transaction related to the expense has been reverted. In such a case, the expense status is automatically set to `reverted`, and the expense is completed. This can happen, for example, when the transaction has been reverted by the merchant. |\n\n_*Additionally, if an admin has previously approved the expense, marked it as repaid/completed, or requested repayment, they can revert their decision.\nIn such a case, the expense goes back to the initial `missing_info` state._\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses#expense-state).",
)

export type ExpenseStateSchema = typeof ExpenseStateSchema.infer

export const ExpenseTransactionTypeSchema = type(
  "'atm' | 'card_payment' | 'fee' | 'transfer' | 'external' | 'mileage_reimbursement' | 'rev_payment'",
).describe(
  'The type of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense.',
)

export type ExpenseTransactionTypeSchema = typeof ExpenseTransactionTypeSchema.infer

export const LabelGroupSchema = type(
  type(type('string').describe('The name of the selected label.')).array(),
)
  .and(type('unknown[] == 1'))
  .describe(
    'A label group with the selected label from that group.\n\nFor example, you might have a label group called **Department**, and the label you select from that group might be **HR**: `"Department": [ "HR" ]`.',
  )

export type LabelGroupSchema = typeof LabelGroupSchema.infer

export const TaxRateSchema = type({
  id: type('string.uuid').describe('The ID of the tax rate.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The name of the tax.'),
  'percentage?': type('number >= 0 & number <= 100').describe(
    'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
  ),
}).describe(
  'The [tax rate](https://developer.revolut.com/docs/api/business#delete-tax-rate) applied to the expense split.',
)

export type TaxRateSchema = typeof TaxRateSchema.infer

export const ExpenseSplitSchema = type({
  amount: type({ 'amount?': AmountSchema, 'currency?': CurrencySchema }).describe(
    'The original amount of the expense split.',
  ),
  category: CategorySchema,
  labels: type({ '[string]': LabelGroupSchema }).describe(
    ':::note\nThis field replaces the expense-level `labels` field, which is now deprecated.\nDuring the deprecation period, the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the first label from the first split.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) assigned to the split, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\nEach split can have a different set of labels.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) when the split has no labels.',
  ),
  tax_rate: TaxRateSchema,
})

export type ExpenseSplitSchema = typeof ExpenseSplitSchema.infer

export const ExpenseSchema = type({
  id: type('string.uuid').describe('The ID of the expense.'),
  state: ExpenseStateSchema,
  transaction_type: ExpenseTransactionTypeSchema,
  'description?': type('string').describe('The description of the expense.'),
  'submitted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the expense was submitted in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the expense was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'payer?': type('string').describe(
    'The name of the [team member](https://developer.revolut.com/docs/api/business#delete-team-member) who made the transaction, refund request, or ATM withdrawal, or the name of the business if the related transaction is of type `fee`.',
  ),
  'merchant?': type('string').describe('The name of the merchant.'),
  'transaction_id?': type('string.uuid').describe(
    'The ID of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense. Not available for transactions of type `external`.',
  ),
  expense_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The expense data depends on the type of the expense and whether it has been completed.\n\nTypically, it's the date and time of the expense [transaction](https://developer.revolut.com/docs/api/business#get-transaction) in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n- If the transaction related to the expense is completed, it is the date and time of its completion ([`completed_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n- Otherwise, it is the date and time of its creation ([`created_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n\nFor reimbursements, it's the payment date provided in the reimbursement request.",
  ),
  labels: type({ '[string]': LabelGroupSchema }).describe(
    ':::warning [Deprecated]\nThis field is deprecated.\nLabels are now assigned per split and returned in `splits[].labels`.\nDuring the deprecation period, this field is still returned for backwards compatibility, and the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the label from the first split.\nThis field will be removed in a future release.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) added to the expense, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) if no label is assigned.',
  ),
  splits: type(ExpenseSplitSchema)
    .array()
    .describe(
      'The splits of the expense.\n\nA single expense can be divided into multiple parts (splits), for example, to allocate different portions of the expense to different categories.',
    ),
  receipt_ids: type('string.uuid[]').describe('The IDs of the receipts related to the expense.'),
  spent_amount: type({ amount: AmountSchema, currency: CurrencySchema }).describe(
    'The expense amount in billed currency.\n\nIf the expense involves FX, this currency can differ from the currency of the splits.',
  ),
})

export type ExpenseSchema = typeof ExpenseSchema.infer

export const ExpensesSchema = type(ExpenseSchema).array()

export type ExpensesSchema = typeof ExpensesSchema.infer

export const IndicativeQuoteEstimatedArrivalSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The estimated arrival date provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  speed: type("'instant' | 'in_seconds' | 'today' | 'tomorrow' | 'by_date'").describe(
    'The expected speed of the transfer.\n\nPossible values are:\n| Value | Description |\n| --- | --- |\n| **`instant`** | The funds are expected to reach the recipient **immediately** after the transfer is created. |\n| **`in_seconds`** | The funds are expected to reach the recipient **within 5 minutes** after the transfer is created. |\n| **`today`** | The funds are expected to reach the recipient by the end of the **same day** the transfer is created. |\n| **`tomorrow`** | The funds are expected to reach the recipient by the end of the **day after** the transfer is created. |\n| **`by_date`** | The funds are expected to reach the recipient by the end of the **day specified** in the `date` parameter. |',
  ),
}).describe(
  'Estimated time and speed of funds arrival in relation to the current date and time.\nPresent if such information is available.',
)

export type IndicativeQuoteEstimatedArrivalSchema =
  typeof IndicativeQuoteEstimatedArrivalSchema.infer

export const SimpleFeeSchema = type({
  amount: type('number').describe('Fee amount in major units.'),
  currency: CurrencySchema,
}).describe('A specific fee component.')

export type SimpleFeeSchema = typeof SimpleFeeSchema.infer

export const IndicativeQuoteFeeBreakdownSchema = type({
  'transfer_fee?': SimpleFeeSchema,
  'exchange_fee?': SimpleFeeSchema,
}).describe(
  'Breakdown of transfer and exchange fees.\n\nWhen the total `fee` is zero, this field is omitted from the response.',
)

export type IndicativeQuoteFeeBreakdownSchema = typeof IndicativeQuoteFeeBreakdownSchema.infer

export const IndicativeQuoteFeeSchema = type({
  amount: type('number').describe('Fee amount in major units.'),
  currency: CurrencySchema,
  'breakdown?': IndicativeQuoteFeeBreakdownSchema,
}).describe('Details of the total fee for the transfer.')

export type IndicativeQuoteFeeSchema = typeof IndicativeQuoteFeeSchema.infer

export const IndicativeQuoteRequestSchema = type({
  account_id: type('string.uuid').describe(
    'The ID of the account from which the transfer will be made.',
  ),
  receiver: PaymentReceiverSchema,
  amount: type('number').describe('The transfer amount in major units.'),
  currency: CurrencySchema,
  'charge_bearer?': ChargeBearerSchema,
  'transfer_reason_code?': TransferReasonCodeSchema,
  'exchange_reason_code?': ExchangeReasonCodeSchema,
}).describe('The request details for an indicative quote.')

export type IndicativeQuoteRequestSchema = typeof IndicativeQuoteRequestSchema.infer

export const MoneySchema = type({
  amount: type('number').describe('Amount in major units.'),
  currency: CurrencySchema,
}).describe('A monetary amount and its associated currency.')

export type MoneySchema = typeof MoneySchema.infer

export const IndicativeQuoteResponseSchema = type({
  amount: MoneySchema.describe(
    'Amount the recipient receives before fees are deducted, in major units.',
  ),
  fee: IndicativeQuoteFeeSchema.describe(
    'Total fee for the transfer (in source or target currency).',
  ),
  estimated_total: MoneySchema.describe(
    "Total amount of money which will be charged on the sender's account.",
  ),
  'estimated_exchange_rate?': type('string').describe(
    'Exchange rate for the transfer.\n\nFor same-currency transfers, this field is omitted from the response.',
  ),
  'estimated_amount_after_exchange?': MoneySchema.describe(
    "Amount of the money converted to the sender's currency.\n\nFor same-currency transfers, this field is omitted from the response.",
  ),
  'estimated_arrival?': IndicativeQuoteEstimatedArrivalSchema,
  'warnings?': type("'volatile_fx_rate'[]").describe(
    'Potential warnings regarding the quote:\n\n| Value | Description |\n| --- | --- |\n| **`volatile_fx_rate`** | Returned when the specified FX rate is volatile. |',
  ),
}).describe('The expected processing attributes for a potential transfer.')

export type IndicativeQuoteResponseSchema = typeof IndicativeQuoteResponseSchema.infer

export const LabelGroupResponseSchema = type({
  id: type('string.uuid').describe('The unique ID of the label group.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the label group.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the label group was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the label group was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type LabelGroupResponseSchema = typeof LabelGroupResponseSchema.infer

export const LabelResponseSchema = type({
  id: type('string.uuid').describe('The unique ID of the label.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the label.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the label was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the label was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type LabelResponseSchema = typeof LabelResponseSchema.infer

export const PaymentStateSchema = type(
  "'CREATED' | 'PENDING' | 'COMPLETED' | 'REVERTED' | 'DECLINED' | 'CANCELLED' | 'FAILED' | 'DELETED'",
).describe('Indicates the state of the transaction.')

export type PaymentStateSchema = typeof PaymentStateSchema.infer

export const PaymentInfoSchema = type({
  id: type('string.uuid').describe(
    'The ID of the payment.\n\nDo not confuse it with the [payment draft ID](https://developer.revolut.com/docs/api/business#get-payment-drafts#response) or [transaction ID](https://developer.revolut.com/docs/api/business#get-transaction).',
  ),
  amount: AmountWithCurrencySchema,
  'currency?': CurrencySchema,
  account_id: type('string.uuid').describe('The ID of the account to pay from.'),
  'receiver?': PaymentReceiverSchema,
  state: PaymentStateSchema,
  'reason?': type('string').describe('The reason for the current state.'),
  'error_message?': type('string').describe('The description of the error message.'),
  current_charge_options: type({
    from: AmountWithCurrencySchema,
    to: AmountWithCurrencySchema,
    'rate?': 'string',
    'fee?': AmountWithCurrencySchema,
  }).describe('The explanation of conversion process.'),
  'reference?': type('string').describe('The description of the transaction.'),
  'transfer_reason_code?': TransferReasonCodeSchema,
}).describe('The details of the payment draft.')

export type PaymentInfoSchema = typeof PaymentInfoSchema.infer

export const PaymentDraftResponseSchema = type({
  'scheduled_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'title?': type('string').describe('The title of the payment draft.'),
  payments: type(PaymentInfoSchema).array().describe('The list of payments in the bulk.'),
  'source?': type("'api' | 'integration' | 'email' | 'business_app'").describe(
    'The source from which the payment draft was created.',
  ),
})

export type PaymentDraftResponseSchema = typeof PaymentDraftResponseSchema.infer

export const PageTokenSchema = type('string').describe(
  'Cursor for the next page. \nUsed for pagination when the total number of results exceeds the maximum number per page.\n\nTo get the next page of results, make a new request and set `page_token` to the `next_page_token` value returned in the previous response.\nOmit this parameter to fetch the first page.\n:::note\nIf there are no more results to fetch, `next_page_token` is not returned in the response.\n:::',
)

export type PageTokenSchema = typeof PageTokenSchema.infer

export const PaymentOrderInfoSchema = type({
  id: type('string.uuid').describe('The ID of the payment draft.'),
  'scheduled_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'title?': type('string').describe('The title of the payment draft.'),
  payments_count: type('number.integer').describe('The number of payments in the payment draft.'),
  'source?': type("'api' | 'integration' | 'email' | 'business_app'").describe(
    'The source from which the payment draft was created.',
  ),
}).describe('A list of payments.')

export type PaymentOrderInfoSchema = typeof PaymentOrderInfoSchema.infer

export const PaymentDraftsResponseSchema = type({
  payment_orders: type(PaymentOrderInfoSchema)
    .array()
    .describe("The list of payment drafts that haven't been sent for processing."),
})

export type PaymentDraftsResponseSchema = typeof PaymentDraftsResponseSchema.infer

export const PaymentRequirementsRequestSchema = type({
  account_id: type('string.uuid').describe(
    'The ID of the account from which the transfer will be made.',
  ),
  receiver: PaymentReceiverSchema,
}).describe('The request details to evaluate payment requirements.')

export type PaymentRequirementsRequestSchema = typeof PaymentRequirementsRequestSchema.infer

export const PaymentRequirementsFieldRegexSchema = type({
  pattern: type('string').describe('The regex pattern the field value must match.'),
  description: type('string').describe('A human-readable description of the regex constraint.'),
}).describe('Regular expression validation rules.')

export type PaymentRequirementsFieldRegexSchema = typeof PaymentRequirementsFieldRegexSchema.infer

export const PaymentRequirementsFieldValidationSchema = type({
  'min_length?': type('number.integer').describe(
    'The minimum allowed character length for the field value.',
  ),
  'max_length?': type('number.integer').describe(
    'The maximum allowed character length for the field value.',
  ),
  'regex?': PaymentRequirementsFieldRegexSchema,
}).describe('Validation rules applied to the field.')

export type PaymentRequirementsFieldValidationSchema =
  typeof PaymentRequirementsFieldValidationSchema.infer

export const PaymentRequirementsFieldOptionSchema = type({
  value: type('string').describe('The accepted value to be passed to the API.'),
  'default?': type('boolean').describe(
    'Indicates the default option for the field if there is one.',
  ),
}).describe('An allowed value option for the field.')

export type PaymentRequirementsFieldOptionSchema = typeof PaymentRequirementsFieldOptionSchema.infer

export const PaymentRequirementsFieldSchema = type({
  name: type('string').describe(
    'The name of the field to be provided in the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.\nMatches the field names in the `/pay` endpoint exactly.\n\nE.g. `reference`, `charge_bearer`, `transfer_reason_code`, `exchange_reason_code`, `fiscal_code`.\n\nUniversally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response.\nFor field descriptions, see the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.',
  ),
  required: type('boolean').describe(
    'Indicates whether this field must be provided for the given transfer.',
  ),
  'validation?': PaymentRequirementsFieldValidationSchema,
  'options?': type(PaymentRequirementsFieldOptionSchema)
    .array()
    .describe(
      'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
    ),
}).describe('Represents a contextual field and its rules.')

export type PaymentRequirementsFieldSchema = typeof PaymentRequirementsFieldSchema.infer

export const PaymentRequirementsResponseSchema = type({
  fields: type(PaymentRequirementsFieldSchema)
    .array()
    .describe(
      'A list of applicable and conditionally required fields for the specific payment context.',
    ),
}).describe('The response containing applicable payment fields and their validation rules.')

export type PaymentRequirementsResponseSchema = typeof PaymentRequirementsResponseSchema.infer

export const PayoutLinkStateSchema = type(
  "'created' | 'failed' | 'awaiting' | 'active' | 'expired' | 'cancelled' | 'processing' | 'processed'",
).describe(
  "The state that the payout link is in.\nPossible states are:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The payout link has been created, but the amount has not yet been [blocked](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links#sender-link-generation). |\n| **`failed`** | The payout link couldn't be generated due to a failure during transaction booking. |\n| **`awaiting`** | The payout link is awaiting approval. |\n| **`active`** | The payout link can be redeemed. |\n| **`expired`** | The payout link cannot be redeemed because it wasn't claimed before its expiry date. |\n| **`cancelled`** | The payout link cannot be redeemed because it was cancelled. |\n| **`processing`** | The payout link has been redeemed and is being processed. |\n| **`processed`** | The payout link has been redeemed and the money has been transferred to the recipient. |",
)

export type PayoutLinkStateSchema = typeof PayoutLinkStateSchema.infer

export const PayoutLinkExpiryDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  "The date and time after which the payout link expires in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\nIf the recipient doesn't claim the money before then, the payout link expires and is no longer available.\n\nThe default and maximum value is the date and time of creating the link + 7 days.",
)

export type PayoutLinkExpiryDateSchema = typeof PayoutLinkExpiryDateSchema.infer

export const PayoutLinkReferenceSchema = type('string').describe(
  'The reference for the payout transaction, provided by the sender.',
)

export type PayoutLinkReferenceSchema = typeof PayoutLinkReferenceSchema.infer

export const PayoutLinkInitialPropsSchema = type({
  id: type('string.uuid').describe('The ID of the payout link.'),
  state: PayoutLinkStateSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the payout link was created in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the payout link was last updated in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  save_counterparty: type('boolean').describe(
    "Indicates whether you chose to save the recipient as your counterparty upon link claim. \nIf `false` then the counterparty will not show up on your counterparties list, for example, when you [retrieve your counterparties](https://developer.revolut.com/docs/api/business#get-counterparties). \nHowever, you can still [retrieve this counterparty by its ID](https://developer.revolut.com/docs/api/business#get-counterparty).\n\nIf you didn't choose to save the counterparty on link creation, you can still do it from your transactions list in the Business app.",
  ),
  request_id: PayoutLinkRequestIdSchema,
  'expiry_date?': PayoutLinkExpiryDateSchema,
  payout_methods: PayoutLinkPayoutMethodsSchema,
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema,
  'url?': type('string.url').describe(
    'The URL of the payout link. Returned only for active payout links.',
  ),
  reference: PayoutLinkReferenceSchema,
  'transfer_reason_code?': TransferReasonCodeSchema,
})

export type PayoutLinkInitialPropsSchema = typeof PayoutLinkInitialPropsSchema.infer

export const PayoutLinkAdditionalPropsSchema = type({
  'counterparty_id?': type('string.uuid').describe(
    "The ID of the counterparty created based on the recipient's details. \n\n:::note\nBy default, the newly created counterparty is hidden from your counterparties list. \n\nTo automatically save it when the link is claimed, pass the `save_counterparty` parameter set to `true`. \n\nAlternatively, you can add the recipient to your counterparties later from the list of transactions in the Business app.\n:::",
  ),
  'transaction_id?': type('string.uuid').describe(
    'The ID of the created transaction. Returned only if the payout has been claimed.',
  ),
  'cancellation_reason?': type("'too_many_name_check_attempts'").describe(
    'The reason for which the payout link was cancelled.',
  ),
})

export type PayoutLinkAdditionalPropsSchema = typeof PayoutLinkAdditionalPropsSchema.infer

export const PayoutLinkSchema = type(PayoutLinkInitialPropsSchema).and(
  PayoutLinkAdditionalPropsSchema,
)

export type PayoutLinkSchema = typeof PayoutLinkSchema.infer

export const PayoutLinksSchema = type(PayoutLinkSchema).array().describe('A list of payout links')

export type PayoutLinksSchema = typeof PayoutLinksSchema.infer

export const ResourceCreatedResponseSchema = type({
  'id?': type('string.uuid').describe('The ID of the created resource.'),
}).describe('Successfully created resource.')

export type ResourceCreatedResponseSchema = typeof ResourceCreatedResponseSchema.infer

export const RoleSchema = type({
  id: type('string').describe(
    'The ID of the role. This can be a UUID or other default role such as `OWNER`.',
  ),
  name: type('string').describe('The name of the role.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the role was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the role was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type RoleSchema = typeof RoleSchema.infer

export const TaxRateResponseSchema = type({
  id: type('string.uuid').describe('The unique ID of the tax rate.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The name of the tax.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the tax rate was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the tax rate was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'percentage?': type('number >= -100 & number <= 100').describe(
    'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.\n\n:::note\nYou cannot create negative tax rates manually. \nHowever, negative tax rates might be synced from your accounting software, if integrated. \n:::',
  ),
})

export type TaxRateResponseSchema = typeof TaxRateResponseSchema.infer

export const TeamMemberStateSchema = type(
  "'created' | 'confirmed' | 'waiting' | 'active' | 'locked' | 'disabled'",
).describe('The state that the team member is in.')

export type TeamMemberStateSchema = typeof TeamMemberStateSchema.infer

export const TeamMemberSchema = type({
  id: type('string.uuid').describe('The ID of the team member.'),
  email: type('string.email').describe('The email of the team member.'),
  'first_name?': type('string').describe("The team member's first name."),
  'last_name?': type('string').describe("The team member's last name."),
  state: TeamMemberStateSchema,
  role_id: type('string').describe(
    "The ID of the team member's [role](https://developer.revolut.com/docs/api/business#get-roles). This can be a UUID or other default role such as `Owner`.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the team member was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the team member was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'department_id?': type('string.uuid').describe(
    'The ID of the [department](https://developer.revolut.com/docs/api/business#get-departments) the team member is assigned to.',
  ),
  'manager_id?': type('string.uuid').describe("The ID of the team member's manager."),
})

export type TeamMemberSchema = typeof TeamMemberSchema.infer

export const TransactionTypeSchema = type
  .enumerated(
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
  )
  .describe('Indicates the transaction type.')

export type TransactionTypeSchema = typeof TransactionTypeSchema.infer

export const TransactionMerchantSchema = type({
  'id?': type('string.uuid').describe('The ID of the merchant.'),
  'name?': type('string').describe(
    'The name of the merchant. If `full_name` is available and merchant mapping applies, this is the cleaned, mapped name.',
  ),
  'full_name?': type('string').describe('The original merchant name supplied by the card network.'),
  'city?': type('string').describe('The city of the merchant.'),
  'category_code?': type('string').describe('The category code of the merchant.'),
  'country?': CountryCodeMerchantSchema,
}).describe('The information about the merchant (only for card transactions).')

export type TransactionMerchantSchema = typeof TransactionMerchantSchema.infer

export const TransactionCounterpartyAccountTypeSchema = type(
  "'self' | 'revolut' | 'external'",
).describe('Indicates the type of the account.')

export type TransactionCounterpartyAccountTypeSchema =
  typeof TransactionCounterpartyAccountTypeSchema.infer

export const TransactionCounterpartySchema = type({
  'account_id?': type('string.uuid').describe('The ID of the counterparty account.'),
  account_type: TransactionCounterpartyAccountTypeSchema,
  'id?': type('string.uuid').describe('The ID of the counterparty.'),
})

export type TransactionCounterpartySchema = typeof TransactionCounterpartySchema.infer

export const TransactionLegSchema = type({
  leg_id: type('string.uuid').describe('The ID of the leg.'),
  amount: type('number').describe('The amount of the transaction.'),
  'fee?': type('number').describe('The amount of the transaction fee.'),
  currency: CurrencySchema,
  'bill_amount?': type('number').describe('The billing amount for cross-currency payments.'),
  'bill_currency?': CurrencySchema,
  account_id: type('string.uuid').describe(
    'The ID of the account that the transaction is associated with.',
  ),
  'counterparty?': TransactionCounterpartySchema,
  'description?': type('string').describe('The transaction leg purpose.'),
  'balance?': type('number').describe(
    'The total balance of the account that the transaction is associated with.',
  ),
}).describe(
  'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the BGP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
)

export type TransactionLegSchema = typeof TransactionLegSchema.infer

export const TransactionCardSchema = type({
  'id?': type('string.uuid').describe('The ID of the card.'),
  'card_number?': type('string').describe('The masked card number.'),
  'first_name?': type('string').describe('The first name of the cardholder.'),
  'last_name?': type('string').describe('The last name of the cardholder.'),
  'phone?': type('string').describe(
    'The phone number of the cardholder in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
  ),
  'references?': type(type(CardReferenceSchema).array())
    .and(type('1 <= unknown[] <= 5'))
    .describe(
      'Card references ([`references`](https://developer.revolut.com/docs/api/business#get-card#response)).\n\n:::note\nThese are the references that were assigned to the card at the time the transaction was made.\nAny [update](https://developer.revolut.com/docs/api/business#update-card-references) to card references does not affect existing transactions.\n:::',
    ),
}).describe('The details of the card associated with the transaction.')

export type TransactionCardSchema = typeof TransactionCardSchema.infer

export const TransactionSchema = type({
  id: type('string').describe('The ID of the transaction.'),
  type: TransactionTypeSchema,
  'request_id?': type('string').describe('The request ID that you provided previously.'),
  state: TransactionStateSchema,
  'reason_code?': type('string').describe(
    'The reason code when the transaction `state` is `declined` or `failed`.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \nThis is required when the transaction `state` is `completed`.',
  ),
  'scheduled_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The scheduled date of the payment, if applicable.\nProvided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'related_transaction_id?': type('string.uuid').describe(
    'The ID of the original transaction to which this transaction is related. \nReturned, for example, when this transaction is a refund of the related transaction, or for transactions related to cashback.',
  ),
  'merchant?': TransactionMerchantSchema,
  'reference?': type('string').describe('The payment reference.'),
  legs: type(TransactionLegSchema)
    .array()
    .describe(
      'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the GBP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
    ),
  'card?': TransactionCardSchema,
  'auth_code?': type('string').describe(
    'The authorization code from the card network.\nReturned for card transactions when the authorization code is available.',
  ),
})

export type TransactionSchema = typeof TransactionSchema.infer

export const TransactionsSchema = type(TransactionSchema).array()

export type TransactionsSchema = typeof TransactionsSchema.infer

export const TransactionPaymentRequestSchema = type({
  request_id: type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique identifier for the transaction, provided by you.  \nThis is used for idempotency to prevent duplicate payments. \nThere are no strict format requirements, but we recommend using UUID v4 values.\n\n:::tip[Retrying requests safely with idempotency]\nIf you do not receive a response (for example, due to a network error or timeout), you can safely retry the request using the same `request_id`. \n\nIf a transaction with the same `request_id` was already created, the API will not create a duplicate transaction.\n\n:::warning[Idempotency expiry]\nIdempotency checks apply only to transactions created **within the last 2 weeks**. \nReusing a `request_id` **after this period** may result in a **new transaction being created**.\n:::',
    ),
  account_id: type('string.uuid').describe('The ID of the account that you send the funds from.'),
  receiver: PaymentReceiverSchema,
  amount: type('number').describe('The amount to transfer.'),
  currency: CurrencySchema,
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      'The reference for the payment.\n\n- For **BRL**/**KRW**/**VND**/**COP**/**LKR**/**CLP**/**NPR** company transfers, and all **INR** transfers:\n          \n  This field must specify the commercial invoice number.\n\n- For other corridors:\n\n  A piece of text or number you provide to help identify what the payment relates to.\n  It can be used, for example, for reconciliation or tracking purposes.\n\n  You might include an invoice number, account or transaction ID, or any other reference meaningful to you.\n\nIf the provided reference is longer than 140 characters, it will be truncated.\nNote that some recipient banks might truncate the reference even further.',
    ),
  'charge_bearer?': ChargeBearerSchema,
  'transfer_reason_code?': TransferReasonCodeSchema,
  'exchange_reason_code?': ExchangeReasonCodeSchema,
  'fiscal_code?': type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      "Fiscal code of the payer, required for payments to Romanian tax authority beneficiaries (counterparty BIC: `TREZROBUXXX`).\n\nThe business's own tax identification number (TIN) is attached automatically from the business profile.",
    ),
  'name_validation_id?': type('string.uuid').describe(
    'The identifier returned by a preceding [account name validation (CoP)](https://developer.revolut.com/docs/api/business#validate-account-name) check.\n\nPass this to link the CoP check to the payment, preventing rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
  ),
})

export type TransactionPaymentRequestSchema = typeof TransactionPaymentRequestSchema.infer

export const TransferReasonSchema = type({
  country: CountryCodeSchema,
  currency: CurrencySchema,
  code: type
    .enumerated(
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
    )
    .describe('Category name of the transfer reason.'),
  description: type('string').describe('The description of the given transfer reason.'),
})

export type TransferReasonSchema = typeof TransferReasonSchema.infer

export const TransferReasonsSchema = type(TransferReasonSchema).array()

export type TransferReasonsSchema = typeof TransferReasonsSchema.infer

export const TransferRequestSchema = type({
  request_id: type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that a transfer is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transfer.\n:::',
    ),
  source_account_id: type('string.uuid').describe(
    'The ID of the source account that you transfer the funds from.',
  ),
  target_account_id: type('string.uuid').describe(
    'The ID of the target account that you transfer the funds to.',
  ),
  amount: type('number').describe('The amount of the funds to be transferred.'),
  currency: CurrencySchema,
  'reference?': type('string').describe('The reference for the funds transfer.'),
}).describe('Transfer the funds between accounts of the business in the same currency.')

export type TransferRequestSchema = typeof TransferRequestSchema.infer

export const TransferResponseSchema = type({
  id: type('string').describe('The ID of the transaction created.'),
  state: TransactionStateSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type TransferResponseSchema = typeof TransferResponseSchema.infer

export const UpdateAccountingCategoryRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The new full name for the accounting category.'),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The new code name for the accounting category.'),
  'default_tax_rate_id?': type('string.uuid').describe(
    'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
  ),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('The new settings for the accounting category.')

export type UpdateAccountingCategoryRequestSchema =
  typeof UpdateAccountingCategoryRequestSchema.infer

export const UpdateDraftPaymentRequestSchema = type({
  'receiver?': PaymentReceiverSchema,
  'amount?': type('number > 0').describe('The amount of the payment.'),
  'currency?': CurrencySchema,
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
    ),
  'charge_bearer?': type("'shared' | 'debtor' | null").describe(
    'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
  ),
  'transfer_reason_code?': TransferReasonCodeSchema,
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('The updated details of a single payment in a payment draft.')

export type UpdateDraftPaymentRequestSchema = typeof UpdateDraftPaymentRequestSchema.infer

export const UpdateLabelGroupRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The new name for the label group.'),
}).describe('The new name for the label group.')

export type UpdateLabelGroupRequestSchema = typeof UpdateLabelGroupRequestSchema.infer

export const UpdateLabelRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The new name for the label.'),
}).describe('The new name for the label.')

export type UpdateLabelRequestSchema = typeof UpdateLabelRequestSchema.infer

export const UpdatePaymentDraftRequestSchema = type({
  'title?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('The title of the payment draft. To clear the title, provide `null`.'),
  'schedule_for?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
    ),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('The updated metadata of a payment draft.')

export type UpdatePaymentDraftRequestSchema = typeof UpdatePaymentDraftRequestSchema.infer

export const UpdateTaxRateRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The new name for the tax rate.'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('The new setting for the tax rate.')

export type UpdateTaxRateRequestSchema = typeof UpdateTaxRateRequestSchema.infer

export const UpdateWebhookRequestSchema = type({
  'url?': UrlSchema.describe(
    'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
  ),
  'events?': type(WebhookEventTypeSchema)
    .array()
    .describe('A list of event types to subscribe to.'),
})

export type UpdateWebhookRequestSchema = typeof UpdateWebhookRequestSchema.infer

export const AccountNameValidationIdSchema = type('string.uuid').describe(
  'The unique identifier of a CoP (Confirmation of Payee) check.\n\nPass this as `name_validation_id` on a subsequent [`POST /pay`](https://developer.revolut.com/docs/api/business#create-payment) request to link the check to the payment.\nThis prevents rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
)

export type AccountNameValidationIdSchema = typeof AccountNameValidationIdSchema.infer

export const ValidateAccountNameRequestSchema = type('unknown')

export type ValidateAccountNameRequestSchema = typeof ValidateAccountNameRequestSchema.infer

export const ValidateAccountNameRequestUKSchema = type({
  account_no: type('string').describe('The account number of the counterparty.'),
  sort_code: type('string').describe("The sort code of the counterparty's account."),
  'company_name?': type('string').describe(
    'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
  ),
})

export type ValidateAccountNameRequestUKSchema = typeof ValidateAccountNameRequestUKSchema.infer

export const ValidateAccountNameRequestAUSchema = type({
  account_no: type('string').describe('The account number of the counterparty.'),
  bsb: type('string').describe(
    "The BSB (Bank-State-Branch) number for the counterparty's account.\nUsed to identify the bank and branch in Australia.",
  ),
  'company_name?': type('string').describe(
    'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
  ),
})

export type ValidateAccountNameRequestAUSchema = typeof ValidateAccountNameRequestAUSchema.infer

export const ValidateAccountNameRequestROSchema = type({
  iban: type('string').describe(
    "The IBAN (International Bank Account Number) for the counterparty's account.",
  ),
  'bic?': type('string').describe(
    "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nThis value is optional. \nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
  ),
  recipient_country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\n\nFor RO CoP, the **possible value** is `RO`.",
    ),
  recipient_currency: type('string')
    .and(/^[A-Z]{3}$/)
    .describe(
      'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor RO CoP, the **possible value** is `RON`.\n',
    ),
  'company_name?': type('string').describe(
    'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n',
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n",
  ),
})

export type ValidateAccountNameRequestROSchema = typeof ValidateAccountNameRequestROSchema.infer

export const ValidateAccountNameRequestEURSchema = type({
  iban: type('string').describe(
    "The IBAN (International Bank Account Number) for the counterparty's account.",
  ),
  'bic?': type('string').describe(
    "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
  ),
  recipient_country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
    ),
  recipient_currency: type('string')
    .and(/^[A-Z]{3}$/)
    .describe(
      'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor VoP, the **possible value** is `EUR`.\n',
    ),
  'company_name?': type('string').describe(
    'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
  ),
})

export type ValidateAccountNameRequestEURSchema = typeof ValidateAccountNameRequestEURSchema.infer

export const ValidateAccountNameResponseSchema = type('unknown')

export type ValidateAccountNameResponseSchema = typeof ValidateAccountNameResponseSchema.infer

export const ValidateAccountNameResponseUKSchema = type({
  result_code: type(
    "'matched' | 'close_match' | 'not_matched' | 'cannot_be_checked' | 'temporarily_unavailable'",
  ).describe(
    "The result of the check. \n\nPossible values for UK:\n\n| Result code       | Description |\n|-------------------|-------------|\n| **`matched`**     | The name and account type match the provided details. |\n| **`close_match`** | The name and/or account type are similar to the provided values: <ul><li>The name is a match, but the account type is incorrect. For example, an individual recipient's name was provided under `company_name`. The **actual account type** is returned.</li><li>The name is similar to the provided values. Account type is correct. The **actual name** is returned.</li><li>The name is similar to the provided values, and the account type is incorrect. The **actual values** are returned.</li></ul>The actual values are returned. |\n| **`not_matched`** | The name and account type don't match the provided values. |\n| **`cannot_be_checked`** | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  ),
  'reason?': AccountNameValidationReasonUKSchema,
  'company_name?': type('string').describe(
    'The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned, otherwise, the name you provided is returned.',
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    'The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned in full.',
  ),
  'name_validation_id?': AccountNameValidationIdSchema,
})

export type ValidateAccountNameResponseUKSchema = typeof ValidateAccountNameResponseUKSchema.infer

export const ValidateAccountNameResponseAUSchema = type({
  result_code: type(
    "'matched' | 'close_match' | 'not_matched' | 'cannot_be_checked' | 'temporarily_unavailable'",
  ).describe(
    "The result of the check. \n\nPossible values for AU:\n\n| Result code                        | Description |\n|------------------------------------|-------------|\n| **`matched`**                      | The name matches the provided details. For personal accounts, this also covers **close matches**, in which case the **actual name** is returned. |\n| **`close_match` (business account)** | The name is similar to the provided value. |\n| **`not_matched`**                  | The name doesn't match the provided values. |\n| **`cannot_be_checked`**            | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`**      | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  ),
  'reason?': AccountNameValidationReasonAUSchema,
  'company_name?': type('string').describe(
    "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
  ),
  'name_validation_id?': AccountNameValidationIdSchema,
})

export type ValidateAccountNameResponseAUSchema = typeof ValidateAccountNameResponseAUSchema.infer

export const ValidateAccountNameResponseROSchema = type({
  result_code: type(
    "'matched' | 'close_match' | 'not_matched' | 'cannot_be_checked' | 'temporarily_unavailable'",
  ).describe(
    "The result of the check. \n\nFor RO CoP, the API **checks if an account exists for the provided IBAN**.\nPossible results are:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | An account with the provided IBAN was found. When this status is returned, the API also returns a partial name of the account holder. Use this returned name to validate your recipient's details. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  ),
  'reason?': AccountNameValidationReasonROSchema,
  'company_name?': type('string').describe(
    "The **partially masked** name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The initial of the last name of the recipient.'),
  }).describe(
    "The partial name of the recipient when the account type is personal, that is, the first name and the last name's initial.\nProvided only if `company_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
  ),
  'name_validation_id?': AccountNameValidationIdSchema,
})

export type ValidateAccountNameResponseROSchema = typeof ValidateAccountNameResponseROSchema.infer

export const ValidateAccountNameResponseEURSchema = type({
  result_code: type(
    "'matched' | 'close_match' | 'not_matched' | 'cannot_be_checked' | 'temporarily_unavailable'",
  ).describe(
    "The result of the check. \n\nPossible values for EUR:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | The name matches the provided details. |\n| **`close_match`**           | The recipient's name is similar to the provided value. The **actual name** is returned. |\n| **`not_matched`**           | The name and account type don't match the provided values. The **name provided in the request** is returned. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support VoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  ),
  'reason?': AccountNameValidationReasonEURSchema,
  'company_name?': type('string').describe(
    "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
  ),
  'name_validation_id?': AccountNameValidationIdSchema,
})

export type ValidateAccountNameResponseEURSchema = typeof ValidateAccountNameResponseEURSchema.infer

export const WebhookV1Schema = type({
  url: type('string.url').describe(
    'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  ),
})

export type WebhookV1Schema = typeof WebhookV1Schema.infer

export const WebhookV2BasicSchema = type({
  id: type('string.uuid').describe('The ID of the webhook.'),
  url: type('string.url').describe(
    'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  ),
  events: type(WebhookEventTypeSchema)
    .array()
    .describe('The list of event types that you are subscribed to.'),
})

export type WebhookV2BasicSchema = typeof WebhookV2BasicSchema.infer

export const WebhookV2Schema = type({
  id: type('string.uuid').describe('The ID of the webhook.'),
  url: type('string.url').describe(
    'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  ),
  events: type(WebhookEventTypeSchema)
    .array()
    .describe('The list of event types that you are subscribed to.'),
  signing_secret: type('string').describe('The signing secret for the webhook.'),
})

export type WebhookV2Schema = typeof WebhookV2Schema.infer

export const WebhooksSchema = type(WebhookV2BasicSchema).array()

export type WebhooksSchema = typeof WebhooksSchema.infer

export const WebhookEventSchema = type({
  id: type('string.uuid').describe('The ID of the webhook event.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the event was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the event was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  webhook_id: type('string.uuid').describe('The ID of the webhook for which the event failed.'),
  webhook_url: type('string.url').describe(
    'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  ),
  payload: type({}).describe('The details of the failed event.'),
  'last_sent_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the last attempt at the event delivery occurred in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
}).describe('A webhook event')

export type WebhookEventSchema = typeof WebhookEventSchema.infer

export const WebhookEventsSchema = type(WebhookEventSchema).array()

export type WebhookEventsSchema = typeof WebhookEventsSchema.infer

export const WebhookSigningSecretRotateRequestSchema = type({
  'expiration_period?': type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
  ),
})

export type WebhookSigningSecretRotateRequestSchema =
  typeof WebhookSigningSecretRotateRequestSchema.infer

export const AnalyticsAggregationCycleSchema = type(
  "'day' | 'week' | 'month' | 'quarter' | 'year'",
).describe(
  'The length of the interval that each returned data point covers, for example `month` returns one data point per month in the requested period.',
)

export type AnalyticsAggregationCycleSchema = typeof AnalyticsAggregationCycleSchema.infer

export const AnalyticsAssetTypeSchema = type(
  "'cash' | 'savings_deposits' | 'savings_mmf' | 'merchant' | 'crypto'",
).describe(
  "The type of the asset contributing to the total wealth:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |",
)

export type AnalyticsAssetTypeSchema = typeof AnalyticsAssetTypeSchema.infer

export const AnalyticsAssetGroupSchema = type("'cash' | 'treasury' | 'merchant'").describe(
  'A group of asset types:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Cash accounts. |\n| **`treasury`** | Combines `savings_deposits`, `savings_mmf`, and `crypto`. |\n| **`merchant`** | Merchant balances. |',
)

export type AnalyticsAssetGroupSchema = typeof AnalyticsAssetGroupSchema.infer

export const AnalyticsCurrencySchema = type('string')
  .and(/^[A-Z]{3}$/)
  .describe(
    'The currency of the amount, provided as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code or a standard cryptocurrency code such as `BTC` or `ETH`.',
  )

export type AnalyticsCurrencySchema = typeof AnalyticsCurrencySchema.infer

export const AnalyticsMoneySchema = type({
  amount: type('string')
    .and(/^-?\d+(\.\d+)?$/)
    .describe('The monetary amount as a decimal string.'),
  currency: AnalyticsCurrencySchema,
}).describe('A monetary amount and the currency it is expressed in.')

export type AnalyticsMoneySchema = typeof AnalyticsMoneySchema.infer

export const AnalyticsTransactionTypeSchema = type('string').describe(
  'The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
)

export type AnalyticsTransactionTypeSchema = typeof AnalyticsTransactionTypeSchema.infer

export const AnalyticsTransactionTypesSchema = type(
  type(
    AnalyticsTransactionTypeSchema.describe(
      '**Array item:** The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions of the given types.')

export type AnalyticsTransactionTypesSchema = typeof AnalyticsTransactionTypesSchema.infer

export const AnalyticsPageTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .describe(
    'An opaque cursor taken from `next_page_token` in a previous response.\nOmit it to retrieve the first page.',
  )

export type AnalyticsPageTokenSchema = typeof AnalyticsPageTokenSchema.infer

export const AnalyticsLimitSchema = type('number.integer >= 1 & number.integer <= 500').describe(
  'The maximum number of rows to return per page.',
)

export type AnalyticsLimitSchema = typeof AnalyticsLimitSchema.infer

export const AnalyticsReportingPeriodStartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  "The start date of the reporting period (inclusive).\nInterpreted in the business's timezone.\nCannot be in the future.",
)

export type AnalyticsReportingPeriodStartSchema = typeof AnalyticsReportingPeriodStartSchema.infer

export const AnalyticsReportingPeriodEndSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  "The end date of the reporting period (exclusive).\nInterpreted in the business's timezone.\nMust be 1-365 days after `from`.\nCannot be in the future.\nFor example, to cover all of January 2025, set the dates as follows: `from` -> `2025-01-01`, `to` -> `2025-02-01`.",
)

export type AnalyticsReportingPeriodEndSchema = typeof AnalyticsReportingPeriodEndSchema.infer

export const AnalyticsAccountIdsSchema = type(
  type(
    type('string.uuid').describe(
      '**Array item:** The ID of an account to include in the analytics.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe(
    'Restricts the analytics to transactions on the given accounts. If not provided, the analytics cover all accounts of the business.',
  )

export type AnalyticsAccountIdsSchema = typeof AnalyticsAccountIdsSchema.infer

export const AnalyticsCurrenciesSchema = type(
  type(
    AnalyticsCurrencySchema.describe(
      '**Array item:** An [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code or a standard cryptocurrency code such as `BTC` or `ETH`.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions in the given currencies.')

export type AnalyticsCurrenciesSchema = typeof AnalyticsCurrenciesSchema.infer

export const AnalyticsMerchantIdsSchema = type(
  type(
    type('string.uuid').describe(
      '**Array item:** The ID of a merchant to include in the analytics.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions made with the given merchants.')

export type AnalyticsMerchantIdsSchema = typeof AnalyticsMerchantIdsSchema.infer

export const AnalyticsBrandIdsSchema = type(
  type(
    type('string.uuid').describe('**Array item:** The ID of a brand to include in the analytics.'),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe(
    'Restricts the analytics to transactions made with the given brands.\nA brand groups multiple merchants.\nFor example, `Amazon UK` and `Amazon PL` are merchants, and `Amazon` is their brand.',
  )

export type AnalyticsBrandIdsSchema = typeof AnalyticsBrandIdsSchema.infer

export const AnalyticsSpendProgramIdsSchema = type(
  type(
    type('string.uuid').describe(
      '**Array item:** The ID of a spend program to include in the analytics.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions made under the given spend programs.')

export type AnalyticsSpendProgramIdsSchema = typeof AnalyticsSpendProgramIdsSchema.infer

export const AnalyticsTeamMemberIdsSchema = type(
  type(
    type('string.uuid').describe(
      '**Array item:** The ID of a team member to include in the analytics.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions made by the given team members.')

export type AnalyticsTeamMemberIdsSchema = typeof AnalyticsTeamMemberIdsSchema.infer

export const AnalyticsMerchantCategoriesSchema = type(
  type(
    type('string').describe('**Array item:** A merchant category to include in the analytics.'),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions with merchants in the given categories.')

export type AnalyticsMerchantCategoriesSchema = typeof AnalyticsMerchantCategoriesSchema.infer

export const AnalyticsMerchantCountriesSchema = type(
  type(
    type('string')
      .and(/^[A-Z]{2}$/)
      .describe(
        '**Array item:** The country of a merchant to include in the analytics, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
      ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions with merchants in the given countries.')

export type AnalyticsMerchantCountriesSchema = typeof AnalyticsMerchantCountriesSchema.infer

export const AnalyticsSpendingFilterSchema = type({
  'account_id?': AnalyticsAccountIdsSchema,
  'merchant_id?': AnalyticsMerchantIdsSchema,
  'brand_id?': AnalyticsBrandIdsSchema,
  'spend_program_id?': AnalyticsSpendProgramIdsSchema,
  'team_member_id?': AnalyticsTeamMemberIdsSchema,
  'currency?': AnalyticsCurrenciesSchema,
  'merchant_category?': AnalyticsMerchantCategoriesSchema,
  'merchant_country?': AnalyticsMerchantCountriesSchema,
  'transaction_type?': AnalyticsTransactionTypesSchema,
}).describe('Filters for the spending report.')

export type AnalyticsSpendingFilterSchema = typeof AnalyticsSpendingFilterSchema.infer

export const AnalyticsSpendingSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  'filter?': AnalyticsSpendingFilterSchema,
})

export type AnalyticsSpendingSearchRequestSchema = typeof AnalyticsSpendingSearchRequestSchema.infer

export const AnalyticsSpendingBreakdownSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: type(
    "'transaction_type' | 'merchant_category' | 'merchant_country' | 'merchant_group' | 'team_member' | 'currency' | 'spend_program'",
  ).describe('The dimension to group spending by.'),
  'filter?': AnalyticsSpendingFilterSchema,
  'limit?': AnalyticsLimitSchema,
  'page_token?': AnalyticsPageTokenSchema,
})

export type AnalyticsSpendingBreakdownSearchRequestSchema =
  typeof AnalyticsSpendingBreakdownSearchRequestSchema.infer

export const AnalyticsIncomeFilterSchema = type({
  'account_id?': AnalyticsAccountIdsSchema,
  'currency?': AnalyticsCurrenciesSchema,
  'transaction_type?': AnalyticsTransactionTypesSchema,
}).describe('Filters for the income report.')

export type AnalyticsIncomeFilterSchema = typeof AnalyticsIncomeFilterSchema.infer

export const AnalyticsIncomeSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  'filter?': AnalyticsIncomeFilterSchema,
})

export type AnalyticsIncomeSearchRequestSchema = typeof AnalyticsIncomeSearchRequestSchema.infer

export const AnalyticsIncomeBreakdownSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: type("'transaction_type' | 'currency'").describe('The dimension to group income by.'),
  'filter?': AnalyticsIncomeFilterSchema,
  'limit?': AnalyticsLimitSchema,
  'page_token?': AnalyticsPageTokenSchema,
})

export type AnalyticsIncomeBreakdownSearchRequestSchema =
  typeof AnalyticsIncomeBreakdownSearchRequestSchema.infer

export const AnalyticsCashflowFilterSchema = type({
  'account_id?': AnalyticsAccountIdsSchema,
}).describe('Filters for the cashflow report.')

export type AnalyticsCashflowFilterSchema = typeof AnalyticsCashflowFilterSchema.infer

export const AnalyticsCashflowSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  'filter?': AnalyticsCashflowFilterSchema,
})

export type AnalyticsCashflowSearchRequestSchema = typeof AnalyticsCashflowSearchRequestSchema.infer

export const AnalyticsTotalWealthFilterSchema = type({
  'asset_type?': type(
    "'cash' | 'savings_deposits' | 'savings_mmf' | 'merchant' | 'crypto'",
  ).describe(
    "Restricts the report to the given asset type.\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |\n\nOmit it to include all asset types.",
  ),
}).describe('Filters for the total wealth report.')

export type AnalyticsTotalWealthFilterSchema = typeof AnalyticsTotalWealthFilterSchema.infer

export const AnalyticsTotalWealthSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  'filter?': AnalyticsTotalWealthFilterSchema,
})

export type AnalyticsTotalWealthSearchRequestSchema =
  typeof AnalyticsTotalWealthSearchRequestSchema.infer

export const AnalyticsTotalWealthBreakdownSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: type("'asset_type' | 'asset_group'").describe(
    'The dimension to group wealth by:\n\n| Dimension value | Example groupings |\n| --- | --- |\n| **`asset_type`** | `cash`, `savings_deposits`, `savings_mmf`, `merchant`, `crypto` |\n| **`asset_group`** | `cash`, `treasury`, `merchant` |',
  ),
})

export type AnalyticsTotalWealthBreakdownSearchRequestSchema =
  typeof AnalyticsTotalWealthBreakdownSearchRequestSchema.infer

export const AnalyticsTimeSeriesDataPointSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The start date of this data point (inclusive). Interpreted in the business's timezone.",
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The end date of this data point (exclusive). Interpreted in the business's timezone.",
  ),
  total: AnalyticsMoneySchema.describe(
    "The total for this data point's interval, i.e. the sum of the transactions in this interval.\nExpressed in the business's base currency.",
  ),
}).describe('A single data point of a time series.')

export type AnalyticsTimeSeriesDataPointSchema = typeof AnalyticsTimeSeriesDataPointSchema.infer

export const AnalyticsSpendingSearchResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total spending for the whole requested period.\nEquals the sum of all data point totals.\nExpressed in the business's base currency.",
  ),
  data_points: type(
    AnalyticsTimeSeriesDataPointSchema.describe(
      '**Array item:** A single data point of the spending time series.',
    ),
  )
    .array()
    .describe('Data points for the requested aggregation cycle.'),
}).describe('A spending time series report with the period total.')

export type AnalyticsSpendingSearchResponseSchema =
  typeof AnalyticsSpendingSearchResponseSchema.infer

export const AnalyticsIncomeSearchResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total income for the whole requested period.\nEquals the sum of all data point totals.\nExpressed in the business's base currency.",
  ),
  data_points: type(
    AnalyticsTimeSeriesDataPointSchema.describe(
      '**Array item:** A single data point of the income time series.',
    ),
  )
    .array()
    .describe('Data points for the requested aggregation cycle.'),
}).describe('An income time series report with the period total.')

export type AnalyticsIncomeSearchResponseSchema = typeof AnalyticsIncomeSearchResponseSchema.infer

export const AnalyticsTotalWealthDataPointSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The start date of this data point (inclusive). Interpreted in the business's timezone.",
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The end date of this data point (exclusive). Interpreted in the business's timezone.",
  ),
  total: AnalyticsMoneySchema.describe(
    "The total value of the business's assets.\nExpressed in the business's base currency.",
  ),
}).describe('A single data point of a total wealth time series.')

export type AnalyticsTotalWealthDataPointSchema = typeof AnalyticsTotalWealthDataPointSchema.infer

export const AnalyticsTotalWealthSearchResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total wealth of the business.\nExpressed in the business's base currency.",
  ),
  data_points: type(
    AnalyticsTotalWealthDataPointSchema.describe(
      '**Array item:** A single data point of the total wealth time series.',
    ),
  )
    .array()
    .describe('Daily data points over the requested period.'),
}).describe('A total wealth time series report with the period total.')

export type AnalyticsTotalWealthSearchResponseSchema =
  typeof AnalyticsTotalWealthSearchResponseSchema.infer

export const AnalyticsTimeSeriesSchema = type({
  data_points: type(
    AnalyticsTimeSeriesDataPointSchema.describe(
      '**Array item:** A single data point of the cashflow time series.',
    ),
  )
    .array()
    .describe('Data points for the requested aggregation cycle.'),
}).describe('A time series of a cashflow side.')

export type AnalyticsTimeSeriesSchema = typeof AnalyticsTimeSeriesSchema.infer

export const AnalyticsCashflowSummarySchema = type({
  total: AnalyticsMoneySchema.describe(
    "The net cashflow, calculated as income minus spending.\nExpressed in the business's base currency.",
  ),
  total_income: AnalyticsMoneySchema.describe(
    "The total income for the requested period.\nExpressed in the business's base currency.",
  ),
  total_spent: AnalyticsMoneySchema.describe(
    "The total spending for the requested period.\nExpressed in the business's base currency.",
  ),
}).describe('The period totals of a cashflow report.')

export type AnalyticsCashflowSummarySchema = typeof AnalyticsCashflowSummarySchema.infer

export const AnalyticsCashflowResponseSchema = type({
  summary: AnalyticsCashflowSummarySchema,
  income: AnalyticsTimeSeriesSchema.describe('The income time series.'),
  spent: AnalyticsTimeSeriesSchema.describe('The spending time series.'),
}).describe('A cashflow report with income and spending time series and the period totals.')

export type AnalyticsCashflowResponseSchema = typeof AnalyticsCashflowResponseSchema.infer

export const AnalyticsExcludedSummarySchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total amount of the excluded transactions.\nExpressed in the business's base currency.",
  ),
  transaction_count: type('number.integer >= 0').describe('The number of excluded transactions.'),
}).describe('Summary of the transactions that a user excluded from analytics.')

export type AnalyticsExcludedSummarySchema = typeof AnalyticsExcludedSummarySchema.infer

export const AnalyticsMerchantCategoryRecordInfoSchema = type({
  type: "'merchant_category'",
  name: type('string').describe('Merchant category display name.'),
})

export type AnalyticsMerchantCategoryRecordInfoSchema =
  typeof AnalyticsMerchantCategoryRecordInfoSchema.infer

export const AnalyticsMerchantCountryRecordInfoSchema = type({
  type: "'merchant_country'",
  country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      'Merchant country, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
    ),
})

export type AnalyticsMerchantCountryRecordInfoSchema =
  typeof AnalyticsMerchantCountryRecordInfoSchema.infer

export const AnalyticsMerchantGroupRecordInfoSchema = type({
  type: "'merchant_group'",
  id: type('string.uuid').describe(
    'The merchant UUID for the `merchant` group, or the brand UUID for the `brand` group.',
  ),
  group: type("'merchant' | 'brand'").describe(
    "Whether the record represents a merchant or a brand.\n\n| Value | Meaning | Example |\n|-------|---------|---------|\n| `merchant` | The merchant doesn't belong to any brand. | Joe's Café |\n| `brand` | The merchant belongs to a brand. | Amazon |",
  ),
  'name?': type('string').describe('Display name of the merchant or brand.'),
})

export type AnalyticsMerchantGroupRecordInfoSchema =
  typeof AnalyticsMerchantGroupRecordInfoSchema.infer

export const AnalyticsTeamMemberRecordInfoSchema = type({
  type: "'team_member'",
  id: type('string.uuid').describe('The team member UUID.'),
})

export type AnalyticsTeamMemberRecordInfoSchema = typeof AnalyticsTeamMemberRecordInfoSchema.infer

export const AnalyticsTransactionTypeRecordInfoSchema = type({
  type: "'transaction_type'",
  transaction_type: AnalyticsTransactionTypeSchema,
})

export type AnalyticsTransactionTypeRecordInfoSchema =
  typeof AnalyticsTransactionTypeRecordInfoSchema.infer

export const AnalyticsCurrencyRecordInfoSchema = type({
  type: "'currency'",
  currency: AnalyticsCurrencySchema,
})

export type AnalyticsCurrencyRecordInfoSchema = typeof AnalyticsCurrencyRecordInfoSchema.infer

export const AnalyticsSpendProgramRecordInfoSchema = type({
  type: "'spend_program'",
  id: type('string.uuid').describe('The spend program UUID.'),
  'name?': type('string').describe('Display name of the spend program.'),
})

export type AnalyticsSpendProgramRecordInfoSchema =
  typeof AnalyticsSpendProgramRecordInfoSchema.infer

export const AnalyticsSpendingRecordInfoSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(AnalyticsMerchantCategoryRecordInfoSchema).and({ type: "'merchant_category'" }),
          ).or(type(AnalyticsMerchantCountryRecordInfoSchema).and({ type: "'merchant_country'" })),
        ).or(type(AnalyticsMerchantGroupRecordInfoSchema).and({ type: "'merchant_group'" })),
      ).or(type(AnalyticsTeamMemberRecordInfoSchema).and({ type: "'team_member'" })),
    ).or(type(AnalyticsTransactionTypeRecordInfoSchema).and({ type: "'transaction_type'" })),
  ).or(type(AnalyticsCurrencyRecordInfoSchema).and({ type: "'currency'" })),
)
  .or(type(AnalyticsSpendProgramRecordInfoSchema).and({ type: "'spend_program'" }))
  .describe(
    'The dimension value that a spending breakdown row represents, for example a merchant category name or a team member ID.',
  )

export type AnalyticsSpendingRecordInfoSchema = typeof AnalyticsSpendingRecordInfoSchema.infer

export const AnalyticsIncomeRecordInfoSchema = type(
  type(AnalyticsTransactionTypeRecordInfoSchema).and({ type: "'transaction_type'" }),
)
  .or(type(AnalyticsCurrencyRecordInfoSchema).and({ type: "'currency'" }))
  .describe(
    'The dimension value that an income breakdown row represents, for example a currency code or transaction type.',
  )

export type AnalyticsIncomeRecordInfoSchema = typeof AnalyticsIncomeRecordInfoSchema.infer

export const AnalyticsAssetTypeRecordInfoSchema = type({
  type: "'asset_type'",
  asset_type: AnalyticsAssetTypeSchema,
})

export type AnalyticsAssetTypeRecordInfoSchema = typeof AnalyticsAssetTypeRecordInfoSchema.infer

export const AnalyticsAssetGroupRecordInfoSchema = type({
  type: "'asset_group'",
  asset_group: AnalyticsAssetGroupSchema,
})

export type AnalyticsAssetGroupRecordInfoSchema = typeof AnalyticsAssetGroupRecordInfoSchema.infer

export const AnalyticsSpendingAggregationRecordSchema = type({
  record_type: type("'default' | 'other' | 'excluded'").describe(
    'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
  ),
  'record_info?': AnalyticsSpendingRecordInfoSchema.describe(
    'The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records.',
  ),
  total: AnalyticsMoneySchema.describe(
    "The total of the transactions in this group, in the business's base currency.",
  ),
  percentage: type('number >= 0 & number <= 100').describe(
    'The share of the overall total that this group represents, on a 0-100 scale.',
  ),
  transaction_count: type('number.integer >= 0').describe(
    'The number of transactions in this group.',
  ),
}).describe(
  'A single row of a spending breakdown, i.e. one group of transactions that share the value of the requested dimension.',
)

export type AnalyticsSpendingAggregationRecordSchema =
  typeof AnalyticsSpendingAggregationRecordSchema.infer

export const AnalyticsIncomeAggregationRecordSchema = type({
  record_type: type("'default' | 'other' | 'excluded'").describe(
    'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
  ),
  'record_info?': AnalyticsIncomeRecordInfoSchema.describe(
    'The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records.',
  ),
  total: AnalyticsMoneySchema.describe(
    "The total of the transactions in this group, in the business's base currency.",
  ),
  percentage: type('number >= 0 & number <= 100').describe(
    'The share of the overall total that this group represents, on a 0-100 scale.',
  ),
  transaction_count: type('number.integer >= 0').describe(
    'The number of transactions in this group.',
  ),
}).describe(
  'A single row of a income breakdown, i.e. one group of transactions that share the value of the requested dimension.',
)

export type AnalyticsIncomeAggregationRecordSchema =
  typeof AnalyticsIncomeAggregationRecordSchema.infer

export const AnalyticsSpendingBreakdownResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total spending for the whole requested period, across all aggregation groups.\nExpressed in the business's base currency.",
  ),
  aggregations: type(
    AnalyticsSpendingAggregationRecordSchema.describe(
      '**Array item:** A single row of the breakdown.',
    ),
  )
    .array()
    .describe(
      "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
    ),
  'next_page_token?': type('string').describe(
    'An opaque cursor for the next page. Omitted when no further pages exist.',
  ),
  'excluded?': AnalyticsExcludedSummarySchema.describe(
    'Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant.',
  ),
}).describe('A spending breakdown report with the period total and one row per dimension value.')

export type AnalyticsSpendingBreakdownResponseSchema =
  typeof AnalyticsSpendingBreakdownResponseSchema.infer

export const AnalyticsIncomeBreakdownResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total income for the whole requested period, across all aggregation groups.\nExpressed in the business's base currency.",
  ),
  aggregations: type(
    AnalyticsIncomeAggregationRecordSchema.describe(
      '**Array item:** A single row of the breakdown.',
    ),
  )
    .array()
    .describe(
      "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
    ),
  'next_page_token?': type('string').describe(
    'An opaque cursor for the next page. Omitted when no further pages exist.',
  ),
  'excluded?': AnalyticsExcludedSummarySchema.describe(
    'Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant.',
  ),
}).describe('An income breakdown report with the period total and one row per dimension value.')

export type AnalyticsIncomeBreakdownResponseSchema =
  typeof AnalyticsIncomeBreakdownResponseSchema.infer

export const AnalyticsTotalWealthAggregationRecordSchema = type({
  record_type: type("'default'").describe(
    'The type of this record.\nTotal wealth breakdowns contain only `default` records.\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of assets sharing the requested dimension value. |',
  ),
  record_info: type(type(AnalyticsAssetTypeRecordInfoSchema).and({ type: "'asset_type'" }))
    .or(type(AnalyticsAssetGroupRecordInfoSchema).and({ type: "'asset_group'" }))
    .describe('The asset type or group of this row.'),
  total: AnalyticsMoneySchema.describe(
    "The total value of the assets in this group, in the business's base currency.",
  ),
  percentage: type('number >= 0 & number <= 100').describe(
    'The share of the overall total that this group represents, on a 0-100 scale.',
  ),
  account_count: type('number.integer >= 0').describe(
    'The number of accounts included in this group.',
  ),
}).describe('A single row of a total wealth breakdown, i.e. one asset type or asset group.')

export type AnalyticsTotalWealthAggregationRecordSchema =
  typeof AnalyticsTotalWealthAggregationRecordSchema.infer

export const AnalyticsTotalWealthBreakdownResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total wealth of the business.\nExpressed in the business's base currency.",
  ),
  aggregations: type(
    AnalyticsTotalWealthAggregationRecordSchema.describe(
      '**Array item:** A single row of the total wealth breakdown.',
    ),
  )
    .array()
    .describe(
      "Rows for the requested dimension, ordered by total in the business's base currency in descending order.\nRows with the same total keep the order in which the values are listed in the enum - see `record_info.asset_type` and `record_info.asset_group`.\nGroup totals and account counts are combined before percentages are calculated.",
    ),
}).describe('A total wealth breakdown by asset type or asset group.')

export type AnalyticsTotalWealthBreakdownResponseSchema =
  typeof AnalyticsTotalWealthBreakdownResponseSchema.infer

export const ErrorV2Schema = type({
  code: type('string').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
  error_id: type('string.uuid').describe(
    'The ID of the specific error instance. Used for traceability.',
  ),
}).describe('An error response.')

export type ErrorV2Schema = typeof ErrorV2Schema.infer

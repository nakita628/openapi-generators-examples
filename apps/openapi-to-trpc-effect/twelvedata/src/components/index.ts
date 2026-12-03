import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const ApiBadRequestErrorResponseBodySchema = Schema.Struct({
  code: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Error code', jsonSchemaExamples: [400] }),
  message: Schema.String.annotate({
    description: 'Error message',
    jsonSchemaExamples: ['Invalid request'],
  }),
  status: Schema.String.annotate({ description: 'Error status', jsonSchemaExamples: ['error'] }),
})

export type ApiBadRequestErrorResponseBodySchema = Schema.Schema.Type<
  typeof ApiBadRequestErrorResponseBodySchema
>

export const ApiForbiddenErrorResponseBodySchema = Schema.Struct({
  code: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Error code', jsonSchemaExamples: [403] }),
  message: Schema.String.annotate({
    description: 'Error message',
    jsonSchemaExamples: ['API key lacks permissions for the requested resource'],
  }),
  status: Schema.String.annotate({ description: 'Error status', jsonSchemaExamples: ['error'] }),
})

export type ApiForbiddenErrorResponseBodySchema = Schema.Schema.Type<
  typeof ApiForbiddenErrorResponseBodySchema
>

export const ApiInternalServerErrorResponseBodySchema = Schema.Struct({
  code: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Error code', jsonSchemaExamples: [500] }),
  message: Schema.String.annotate({
    description: 'Error message',
    jsonSchemaExamples: ['Internal server error'],
  }),
  status: Schema.String.annotate({ description: 'Error status', jsonSchemaExamples: ['error'] }),
})

export type ApiInternalServerErrorResponseBodySchema = Schema.Schema.Type<
  typeof ApiInternalServerErrorResponseBodySchema
>

export const ApiNotFoundErrorResponseBodySchema = Schema.Struct({
  code: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Error code', jsonSchemaExamples: [404] }),
  message: Schema.String.annotate({
    description: 'Error message',
    jsonSchemaExamples: ['symbol or figi parameter is missing or invalid'],
  }),
  status: Schema.String.annotate({ description: 'Error status', jsonSchemaExamples: ['error'] }),
})

export type ApiNotFoundErrorResponseBodySchema = Schema.Schema.Type<
  typeof ApiNotFoundErrorResponseBodySchema
>

export const ApiParameterTooLongErrorResponseBodySchema = Schema.Struct({
  code: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Error code', jsonSchemaExamples: [414] }),
  message: Schema.String.annotate({
    description: 'Error message',
    jsonSchemaExamples: ['Input parameter array exceeds the allowed length'],
  }),
  status: Schema.String.annotate({ description: 'Error status', jsonSchemaExamples: ['error'] }),
})

export type ApiParameterTooLongErrorResponseBodySchema = Schema.Schema.Type<
  typeof ApiParameterTooLongErrorResponseBodySchema
>

export const ApiTooManyRequestsErrorResponseBodySchema = Schema.Struct({
  code: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Error code', jsonSchemaExamples: [429] }),
  message: Schema.String.annotate({
    description: 'Error message',
    jsonSchemaExamples: [
      'You have run out of API credits for the current minute. 1000 API credits were used, with the current limit being 987. Wait for the next minute or consider upgrading your plan at https://twelvedata.com/pricing',
    ],
  }),
  status: Schema.String.annotate({ description: 'Error status', jsonSchemaExamples: ['error'] }),
})

export type ApiTooManyRequestsErrorResponseBodySchema = Schema.Schema.Type<
  typeof ApiTooManyRequestsErrorResponseBodySchema
>

export const ApiUnauthorizedErrorResponseBodySchema = Schema.Struct({
  code: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Error code', jsonSchemaExamples: [401] }),
  message: Schema.String.annotate({
    description: 'Error message',
    jsonSchemaExamples: ['apikey parameter is incorrect or not specified'],
  }),
  status: Schema.String.annotate({ description: 'Error status', jsonSchemaExamples: ['error'] }),
})

export type ApiUnauthorizedErrorResponseBodySchema = Schema.Schema.Type<
  typeof ApiUnauthorizedErrorResponseBodySchema
>

export const AssetsInfoCurrentAssetsReceivablesSchema = Schema.Struct({
  total_receivables: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total receivables', jsonSchemaExamples: [60985000000] }),
  ),
  accounts_receivable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Accounts receivable',
      jsonSchemaExamples: [29508000000],
    }),
  ),
  gross_accounts_receivable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Gross accounts receivable',
      jsonSchemaExamples: [29508000000],
    }),
  ),
  allowance_for_doubtful_accounts_receivable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Allowance for doubtful accounts receivable',
      jsonSchemaExamples: [29508000000],
    }),
  ),
  receivables_adjustments_allowances: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Receivables adjustments allowances',
      jsonSchemaExamples: [29508000000],
    }),
  ),
  other_receivables: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Other receivables', jsonSchemaExamples: [31477000000] }),
  ),
  due_from_related_parties_current: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Due from related parties current',
      jsonSchemaExamples: [31477000000],
    }),
  ),
  taxes_receivable: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Taxes receivable', jsonSchemaExamples: [31477000000] }),
  ),
  accrued_interest_receivable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Accrued interest receivable',
      jsonSchemaExamples: [31477000000],
    }),
  ),
  notes_receivable: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Notes receivable', jsonSchemaExamples: [31477000000] }),
  ),
  loans_receivable: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Loans receivable', jsonSchemaExamples: [31477000000] }),
  ),
}).annotate({ description: 'Receivables information' })

export type AssetsInfoCurrentAssetsReceivablesSchema = Schema.Schema.Type<
  typeof AssetsInfoCurrentAssetsReceivablesSchema
>

export const AssetsInfoCurrentAssetsInventorySchema = Schema.Struct({
  total_inventory: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total inventory', jsonSchemaExamples: [6331000000] }),
  ),
  inventories_adjustments_allowances: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Inventories adjustments allowances',
      jsonSchemaExamples: [6331000000],
    }),
  ),
  other_inventories: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Other inventories', jsonSchemaExamples: [6331000000] }),
  ),
  finished_goods: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Finished goods', jsonSchemaExamples: [6331000000] }),
  ),
  work_in_process: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Work in process', jsonSchemaExamples: [6331000000] }),
  ),
  raw_materials: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Raw materials', jsonSchemaExamples: [6331000000] }),
  ),
}).annotate({ description: 'Inventory information' })

export type AssetsInfoCurrentAssetsInventorySchema = Schema.Schema.Type<
  typeof AssetsInfoCurrentAssetsInventorySchema
>

export const AssetsInfoCurrentAssetsSchema = Schema.Struct({
  total_current_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total current assets',
      jsonSchemaExamples: [143566000000],
    }),
  ),
  cash_cash_equivalents_and_short_term_investments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash cash equivalents and short term investments',
      jsonSchemaExamples: [61555000000],
    }),
  ),
  cash_and_cash_equivalents: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash and cash equivalents',
      jsonSchemaExamples: [29965000000],
    }),
  ),
  cash_equivalents: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cash equivalents', jsonSchemaExamples: [1606000000] }),
  ),
  cash_financial: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cash financial', jsonSchemaExamples: [28359000000] }),
  ),
  other_short_term_investments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other short term investments',
      jsonSchemaExamples: [31590000000],
    }),
  ),
  restricted_cash: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Restricted cash', jsonSchemaExamples: [31590000000] }),
  ),
  receivables: Schema.optionalKey(AssetsInfoCurrentAssetsReceivablesSchema),
  inventory: Schema.optionalKey(AssetsInfoCurrentAssetsInventorySchema),
  prepaid_assets: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Prepaid assets', jsonSchemaExamples: [14695000000] }),
  ),
  current_deferred_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current deferred assets',
      jsonSchemaExamples: [14695000000],
    }),
  ),
  current_deferred_taxes_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current deferred taxes assets',
      jsonSchemaExamples: [14695000000],
    }),
  ),
  assets_held_for_sale_current: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Assets held for sale current',
      jsonSchemaExamples: [14695000000],
    }),
  ),
  hedging_assets_current: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Hedging assets current',
      jsonSchemaExamples: [14695000000],
    }),
  ),
  other_current_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other current assets',
      jsonSchemaExamples: [14695000000],
    }),
  ),
}).annotate({ description: 'Current assets information' })

export type AssetsInfoCurrentAssetsSchema = Schema.Schema.Type<typeof AssetsInfoCurrentAssetsSchema>

export const AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema = Schema.Struct({
  goodwill: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Goodwill', jsonSchemaExamples: [100544000000] }),
  ),
  other_intangible_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other intangible assets',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  total_goodwill_and_intangible_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total goodwill and intangible assets',
      jsonSchemaExamples: [100544000000],
    }),
  ),
}).annotate({ description: 'Goodwill and other intangible assets information' })

export type AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema = Schema.Schema.Type<
  typeof AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema
>

export const AssetsInfoNonCurrentAssetsSchema = Schema.Struct({
  total_non_current_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total non current assets',
      jsonSchemaExamples: [209017000000],
    }),
  ),
  financial_assets: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Financial assets', jsonSchemaExamples: [209017000000] }),
  ),
  investments_and_advances: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Investments and advances',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  other_investments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other investments',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  investment_in_financial_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Investment in financial assets',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  held_to_maturity_securities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Held to maturity securities',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  available_for_sale_securities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Available for sale securities',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  financial_assets_designated_as_fair_value_through_profit_or_loss_total: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Financial assets designated as fair value through profit or loss total',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  trading_securities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Trading securities',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  long_term_equity_investment: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Long term equity investment',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  investments_in_joint_ventures_at_cost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Investments in joint ventures at cost',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  investments_in_other_ventures_under_equity_method: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Investments in other ventures under equity method',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  investments_in_associates_at_cost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Investments in associates at cost',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  investments_in_subsidiaries_at_cost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Investments in subsidiaries at cost',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  investment_properties: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Investment properties',
      jsonSchemaExamples: [100544000000],
    }),
  ),
  goodwill_and_other_intangible_assets: Schema.optionalKey(
    AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema,
  ),
  net_ppe: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Net ppe', jsonSchemaExamples: [54376000000] }),
  ),
  gross_ppe: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Gross ppe', jsonSchemaExamples: [125260000000] }),
  ),
  accumulated_depreciation: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Accumulated depreciation',
      jsonSchemaExamples: [-70884000000],
    }),
  ),
  leases: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Leases', jsonSchemaExamples: [12839000000] }),
  ),
  construction_in_progress: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Construction in progress',
      jsonSchemaExamples: [12839000000],
    }),
  ),
  other_properties: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Other properties', jsonSchemaExamples: [10661000000] }),
  ),
  machinery_furniture_equipment: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Machinery furniture equipment',
      jsonSchemaExamples: [78314000000],
    }),
  ),
  buildings_and_improvements: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Buildings and improvements',
      jsonSchemaExamples: [12839000000],
    }),
  ),
  land_and_improvements: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Land and improvements',
      jsonSchemaExamples: [23446000000],
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Properties', jsonSchemaExamples: [0] }),
  ),
  non_current_accounts_receivable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Non current accounts receivable',
      jsonSchemaExamples: [12839000000],
    }),
  ),
  non_current_note_receivables: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Non current note receivables',
      jsonSchemaExamples: [12839000000],
    }),
  ),
  due_from_related_parties_non_current: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Due from related parties non current',
      jsonSchemaExamples: [12839000000],
    }),
  ),
  non_current_prepaid_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Non current prepaid assets',
      jsonSchemaExamples: [12839000000],
    }),
  ),
  non_current_deferred_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Non current deferred assets',
      jsonSchemaExamples: [17852000000],
    }),
  ),
  non_current_deferred_taxes_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Non current deferred taxes assets',
      jsonSchemaExamples: [17852000000],
    }),
  ),
  defined_pension_benefit: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Defined pension benefit',
      jsonSchemaExamples: [12839000000],
    }),
  ),
  other_non_current_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other non current assets',
      jsonSchemaExamples: [36245000000],
    }),
  ),
}).annotate({ description: 'Non-current assets information' })

export type AssetsInfoNonCurrentAssetsSchema = Schema.Schema.Type<
  typeof AssetsInfoNonCurrentAssetsSchema
>

export const AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema =
  Schema.Struct({
    total_payables_and_accrued_expenses: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total payables and accrued expenses',
        jsonSchemaExamples: [71430000000],
      }),
    ),
    accounts_payable: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Accounts payable',
        jsonSchemaExamples: [62611000000],
      }),
    ),
    current_accrued_expenses: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Current accrued expenses',
        jsonSchemaExamples: [9822000000],
      }),
    ),
    interest_payable: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Interest payable', jsonSchemaExamples: [9822000000] }),
    ),
    payables: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Payables', jsonSchemaExamples: [71430000000] }),
    ),
    other_payable: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Other payable', jsonSchemaExamples: [9822000000] }),
    ),
    due_to_related_parties_current: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Due to related parties current',
        jsonSchemaExamples: [9822000000],
      }),
    ),
    dividends_payable: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Dividends payable',
        jsonSchemaExamples: [9822000000],
      }),
    ),
    total_tax_payable: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total tax payable',
        jsonSchemaExamples: [8819000000],
      }),
    ),
    income_tax_payable: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Income tax payable',
        jsonSchemaExamples: [8819000000],
      }),
    ),
  }).annotate({ description: 'Payables and accrued expenses information' })

export type AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema =
  Schema.Schema.Type<typeof AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema>

export const AssetsInfoLiabilitiesCurrentLiabilitiesSchema = Schema.Struct({
  total_current_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total current liabilities',
      jsonSchemaExamples: [145308000000],
    }),
  ),
  current_debt_and_capital_lease_obligation: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current debt and capital lease obligation',
      jsonSchemaExamples: [17382000000],
    }),
  ),
  current_debt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Current debt', jsonSchemaExamples: [15807000000] }),
  ),
  current_capital_lease_obligation: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current capital lease obligation',
      jsonSchemaExamples: [1575000000],
    }),
  ),
  other_current_borrowings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other current borrowings',
      jsonSchemaExamples: [9822000000],
    }),
  ),
  line_of_credit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Line of credit', jsonSchemaExamples: [9822000000] }),
  ),
  commercial_paper: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Commercial paper', jsonSchemaExamples: [5985000000] }),
  ),
  current_notes_payable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current notes payable',
      jsonSchemaExamples: [9822000000],
    }),
  ),
  current_provisions: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Current provisions', jsonSchemaExamples: [9822000000] }),
  ),
  payables_and_accrued_expenses: Schema.optionalKey(
    AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema,
  ),
  pension_and_other_post_retirement_benefit_plans_current: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Pension and other post retirement benefit plans current',
      jsonSchemaExamples: [8061000000],
    }),
  ),
  employee_benefits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Employee benefits', jsonSchemaExamples: [8061000000] }),
  ),
  current_deferred_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current deferred liabilities',
      jsonSchemaExamples: [8061000000],
    }),
  ),
  current_deferred_revenue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current deferred revenue',
      jsonSchemaExamples: [8061000000],
    }),
  ),
  current_deferred_taxes_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current deferred taxes liabilities',
      jsonSchemaExamples: [8061000000],
    }),
  ),
  other_current_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other current liabilities',
      jsonSchemaExamples: [48435000000],
    }),
  ),
  liabilities_held_for_sale_non_current: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Liabilities held for sale non current',
      jsonSchemaExamples: [48435000000],
    }),
  ),
}).annotate({ description: 'Current liabilities information' })

export type AssetsInfoLiabilitiesCurrentLiabilitiesSchema = Schema.Schema.Type<
  typeof AssetsInfoLiabilitiesCurrentLiabilitiesSchema
>

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema =
  Schema.Struct({
    total_long_term_debt_and_capital_lease_obligation: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total long term debt and capital lease obligation',
        jsonSchemaExamples: [106548000000],
      }),
    ),
    long_term_debt: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Long term debt', jsonSchemaExamples: [95281000000] }),
    ),
    long_term_capital_lease_obligation: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Long term capital lease obligation',
        jsonSchemaExamples: [11267000000],
      }),
    ),
  }).annotate({ description: 'Long term debt and capital lease obligation information' })

export type AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema =
  Schema.Schema.Type<
    typeof AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema
  >

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema = Schema.Struct({
  total_non_current_liabilities_net_minority_interest: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total non current liabilities net minority interest',
      jsonSchemaExamples: [145129000000],
    }),
  ),
  long_term_debt_and_capital_lease_obligation: Schema.optionalKey(
    AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema,
  ),
  long_term_provisions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Long term provisions',
      jsonSchemaExamples: [15457000000],
    }),
  ),
  non_current_pension_and_other_postretirement_benefit_plans: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Non current pension and other postretirement benefit plans',
      jsonSchemaExamples: [15457000000],
    }),
  ),
  non_current_accrued_expenses: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Non current accrued expenses',
      jsonSchemaExamples: [15457000000],
    }),
  ),
  due_to_related_parties_non_current: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Due to related parties non current',
      jsonSchemaExamples: [15457000000],
    }),
  ),
  trade_and_other_payables_non_current: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Trade and other payables non current',
      jsonSchemaExamples: [15457000000],
    }),
  ),
  non_current_deferred_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Non current deferred liabilities',
      jsonSchemaExamples: [15457000000],
    }),
  ),
  non_current_deferred_revenue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Non current deferred revenue',
      jsonSchemaExamples: [15457000000],
    }),
  ),
  non_current_deferred_taxes_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Non current deferred taxes liabilities',
      jsonSchemaExamples: [15457000000],
    }),
  ),
  other_non_current_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other non current liabilities',
      jsonSchemaExamples: [23124000000],
    }),
  ),
  preferred_securities_outside_stock_equity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Preferred securities outside stock equity',
      jsonSchemaExamples: [15457000000],
    }),
  ),
  derivative_product_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Derivative product liabilities',
      jsonSchemaExamples: [15457000000],
    }),
  ),
  capital_lease_obligations: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Capital lease obligations',
      jsonSchemaExamples: [12842000000],
    }),
  ),
  restricted_common_stock: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Restricted common stock',
      jsonSchemaExamples: [12842000000],
    }),
  ),
}).annotate({ description: 'Non-current liabilities information' })

export type AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema = Schema.Schema.Type<
  typeof AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema
>

export const EquityInfoCapitalStockSchema = Schema.Struct({
  common_stock: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Common stock', jsonSchemaExamples: [73812000000] }),
  ),
  preferred_stock: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Preferred stock', jsonSchemaExamples: [73812000000] }),
  ),
  total_partnership_capital: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total partnership capital',
      jsonSchemaExamples: [73812000000],
    }),
  ),
  general_partnership_capital: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'General partnership capital',
      jsonSchemaExamples: [73812000000],
    }),
  ),
  limited_partnership_capital: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Limited partnership capital',
      jsonSchemaExamples: [73812000000],
    }),
  ),
  capital_stock: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Capital stock', jsonSchemaExamples: [73812000000] }),
  ),
  other_capital_stock: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other capital stock',
      jsonSchemaExamples: [73812000000],
    }),
  ),
  additional_paid_in_capital: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Additional paid in capital',
      jsonSchemaExamples: [73812000000],
    }),
  ),
  retained_earnings: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Retained earnings', jsonSchemaExamples: [-214000000] }),
  ),
  treasury_stock: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Treasury stock', jsonSchemaExamples: [73812000000] }),
  ),
  treasury_shares_number: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Treasury shares number', jsonSchemaExamples: [0] }),
  ),
  ordinary_shares_number: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Ordinary shares number',
      jsonSchemaExamples: [15550061000],
    }),
  ),
  preferred_shares_number: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Preferred shares number',
      jsonSchemaExamples: [73812000000],
    }),
  ),
  share_issued: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Share issued', jsonSchemaExamples: [15550061000] }),
  ),
}).annotate({ description: 'Capital stock information' })

export type EquityInfoCapitalStockSchema = Schema.Schema.Type<typeof EquityInfoCapitalStockSchema>

export const EquityInfoEquityAdjustmentsSchema = Schema.Struct({
  gains_losses_not_affecting_retained_earnings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Gains losses not affecting retained earnings',
      jsonSchemaExamples: [-11452000000],
    }),
  ),
  other_equity_adjustments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other equity adjustments',
      jsonSchemaExamples: [-11452000000],
    }),
  ),
  fixed_assets_revaluation_reserve: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fixed assets revaluation reserve',
      jsonSchemaExamples: [11452000000],
    }),
  ),
  foreign_currency_translation_adjustments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Foreign currency translation adjustments',
      jsonSchemaExamples: [11452000000],
    }),
  ),
  minimum_pension_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Minimum pension liabilities',
      jsonSchemaExamples: [11452000000],
    }),
  ),
  unrealized_gain_loss: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Unrealized gain loss',
      jsonSchemaExamples: [11452000000],
    }),
  ),
}).annotate({ description: 'Equity adjustments information' })

export type EquityInfoEquityAdjustmentsSchema = Schema.Schema.Type<
  typeof EquityInfoEquityAdjustmentsSchema
>

export const EquityInfoSchema = Schema.Struct({
  total_equity_gross_minority_interest: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total equity gross minority interest',
      jsonSchemaExamples: [62146000000],
    }),
  ),
  stockholders_equity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Stockholders equity',
      jsonSchemaExamples: [62146000000],
    }),
  ),
  common_stock_equity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Common stock equity',
      jsonSchemaExamples: [62146000000],
    }),
  ),
  preferred_stock_equity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Preferred stock equity',
      jsonSchemaExamples: [62146000000],
    }),
  ),
  other_equity_interest: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other equity interest',
      jsonSchemaExamples: [62146000000],
    }),
  ),
  minority_interest: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Minority interest', jsonSchemaExamples: [62146000000] }),
  ),
  total_capitalization: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total capitalization',
      jsonSchemaExamples: [157427000000],
    }),
  ),
  net_tangible_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net tangible assets',
      jsonSchemaExamples: [62146000000],
    }),
  ),
  tangible_book_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Tangible book value',
      jsonSchemaExamples: [62146000000],
    }),
  ),
  invested_capital: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Invested capital', jsonSchemaExamples: [173234000000] }),
  ),
  working_capital: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Working capital', jsonSchemaExamples: [-1742000000] }),
  ),
  capital_stock: Schema.optionalKey(EquityInfoCapitalStockSchema),
  equity_adjustments: Schema.optionalKey(EquityInfoEquityAdjustmentsSchema),
  net_debt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Net debt', jsonSchemaExamples: [81123000000] }),
  ),
  total_debt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total debt', jsonSchemaExamples: [123930000000] }),
  ),
}).annotate({ description: 'EquityInfo represents equity information' })

export type EquityInfoSchema = Schema.Schema.Type<typeof EquityInfoSchema>

export const AssetsInfoLiabilitiesSchema = Schema.Struct({
  total_liabilities_net_minority_interest: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total liabilities net minority interest',
      jsonSchemaExamples: [290437000000],
    }),
  ),
  current_liabilities: Schema.optionalKey(AssetsInfoLiabilitiesCurrentLiabilitiesSchema),
  non_current_liabilities: Schema.optionalKey(AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema),
  equity: Schema.optionalKey(EquityInfoSchema),
}).annotate({ description: 'Liabilities information' })

export type AssetsInfoLiabilitiesSchema = Schema.Schema.Type<typeof AssetsInfoLiabilitiesSchema>

export const AssetsInfoSchema = Schema.Struct({
  total_assets: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total assets', jsonSchemaExamples: [352583000000] }),
  ),
  current_assets: Schema.optionalKey(AssetsInfoCurrentAssetsSchema),
  non_current_assets: Schema.optionalKey(AssetsInfoNonCurrentAssetsSchema),
  liabilities: Schema.optionalKey(AssetsInfoLiabilitiesSchema),
}).annotate({ description: 'AssetsInfo represents assets information in the balance sheet' })

export type AssetsInfoSchema = Schema.Schema.Type<typeof AssetsInfoSchema>

export const BalanceSheetConsolidatedItemSchema = Schema.Struct({
  fiscal_date: Schema.String.annotate({
    description: 'Date of fiscal period ending',
    jsonSchemaExamples: ['2023-09-30'],
  }),
  assets: Schema.optionalKey(AssetsInfoSchema),
}).annotate({ description: 'Balance sheet for a specific fiscal date' })

export type BalanceSheetConsolidatedItemSchema = Schema.Schema.Type<
  typeof BalanceSheetConsolidatedItemSchema
>

export const BondsResponseItemAccessSchema = Schema.Struct({
  global: Schema.String.annotate({
    description: 'Level of access to the symbol',
    jsonSchemaExamples: ['Basic'],
  }),
  plan: Schema.String.annotate({
    description: 'The individual plan name for the symbol',
    jsonSchemaExamples: ['Basic'],
  }),
  plan_business: Schema.String.annotate({
    description: 'The business plan name for the symbol',
    jsonSchemaExamples: ['Basic'],
  }),
}).annotate({
  description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
})

export type BondsResponseItemAccessSchema = Schema.Schema.Type<typeof BondsResponseItemAccessSchema>

export const BondResponseItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({ description: 'Bond symbol', jsonSchemaExamples: ['US2Y'] }),
  name: Schema.String.annotate({
    description: 'Full name of the bond',
    jsonSchemaExamples: ['US Treasury Yield 2 Years'],
  }),
  country: Schema.String.annotate({
    description: 'Country where the bond is located',
    jsonSchemaExamples: ['United States'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of the bond according to the ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where the bond is traded',
    jsonSchemaExamples: ['NYSE'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNYS'],
  }),
  type: Schema.String.annotate({ description: 'Type of the bond', jsonSchemaExamples: ['Bond'] }),
  access: Schema.optionalKey(BondsResponseItemAccessSchema),
}).annotate({ description: 'BondResponseItem represents details of a bond' })

export type BondResponseItemSchema = Schema.Schema.Type<typeof BondResponseItemSchema>

export const CashFlowDataCashFlowFromOperatingActivitiesSchema = Schema.Struct({
  net_income_from_continuing_operations: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net income from continuing operations',
      jsonSchemaExamples: [96995000000],
    }),
  ),
  operating_cash_flow: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Operating cash flow',
      jsonSchemaExamples: [110543000000],
    }),
  ),
  cash_flow_from_continuing_operating_activities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash flow from continuing operating activities',
      jsonSchemaExamples: [110543000000],
    }),
  ),
  cash_from_discontinued_operating_activities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash from discontinued operating activities',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  cash_flow_from_discontinued_operation: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash flow from discontinued operation',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  free_cash_flow: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Free cash flow', jsonSchemaExamples: [99584000000] }),
  ),
  cash_flows_from_used_in_operating_activities_direct: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash flows from used in operating activities direct',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  taxes_refund_paid: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Taxes refund paid',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  taxes_refund_paid_direct: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Taxes refund paid direct',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  interest_received: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interest received',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  interest_received_direct: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interest received direct',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  interest_paid: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Interest paid', jsonSchemaExamples: [108488000000] }),
  ),
  interest_paid_direct: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interest paid direct',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  dividend_received: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Dividend received',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  dividend_received_direct: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Dividend received direct',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  dividend_paid: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Dividend paid', jsonSchemaExamples: [108488000000] }),
  ),
  dividend_paid_direct: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Dividend paid direct',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  change_in_working_capital: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in working capital',
      jsonSchemaExamples: [-6577000000],
    }),
  ),
  change_in_other_working_capital: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in other working capital',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  change_in_receivables: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in receivables',
      jsonSchemaExamples: [-417000000],
    }),
  ),
  changes_in_account_receivables: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Changes in account receivables',
      jsonSchemaExamples: [-1688000000],
    }),
  ),
  change_in_payables_and_accrued_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in payables and accrued expense',
      jsonSchemaExamples: [-1889000000],
    }),
  ),
  change_in_accrued_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in accrued expense',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  change_in_payable: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Change in payable', jsonSchemaExamples: [-1889000000] }),
  ),
  change_in_dividend_payable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in dividend payable',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  change_in_account_payable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in account payable',
      jsonSchemaExamples: [-1889000000],
    }),
  ),
  change_in_tax_payable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in tax payable',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  change_in_income_tax_payable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in income tax payable',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  change_in_interest_payable: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in interest payable',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  change_in_other_current_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in other current liabilities',
      jsonSchemaExamples: [3031000000],
    }),
  ),
  change_in_other_current_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in other current assets',
      jsonSchemaExamples: [-5684000000],
    }),
  ),
  change_in_inventory: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in inventory',
      jsonSchemaExamples: [-1618000000],
    }),
  ),
  change_in_prepaid_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Change in prepaid assets',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  other_non_cash_items: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other non cash items',
      jsonSchemaExamples: [-2227000000],
    }),
  ),
  excess_tax_benefit_from_stock_based_compensation: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Excess tax benefit from stock based compensation',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  stock_based_compensation: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Stock based compensation',
      jsonSchemaExamples: [10833000000],
    }),
  ),
  unrealized_gain_loss_on_investment_securities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Unrealized gain loss on investment securities',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  provision_and_write_off_of_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Provision and write off of assets',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  asset_impairment_charge: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Asset impairment charge',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  amortization_of_securities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Amortization of securities',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  deferred_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Deferred tax', jsonSchemaExamples: [108488000000] }),
  ),
  deferred_income_tax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Deferred income tax',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  depreciation_amortization_depletion: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Depreciation amortization depletion',
      jsonSchemaExamples: [11519000000],
    }),
  ),
  depletion: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Depletion', jsonSchemaExamples: [108488000000] }),
  ),
  depreciation_and_amortization: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Depreciation and amortization',
      jsonSchemaExamples: [11519000000],
    }),
  ),
  amortization_cash_flow: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Amortization cash flow',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  amortization_of_intangibles: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Amortization of intangibles',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  depreciation: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Depreciation', jsonSchemaExamples: [108488000000] }),
  ),
  operating_gains_losses: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Operating gains losses',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  pension_and_employee_benefit_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Pension and employee benefit expense',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  earnings_losses_from_equity_investments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Earnings losses from equity investments',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  gain_loss_on_investment_securities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Gain loss on investment securities',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  net_foreign_currency_exchange_gain_loss: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net foreign currency exchange gain loss',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  gain_loss_on_sale_of_ppe: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Gain loss on sale of ppe',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  gain_loss_on_sale_of_business: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Gain loss on sale of business',
      jsonSchemaExamples: [108488000000],
    }),
  ),
}).annotate({ description: 'Cash flow from operating activities' })

export type CashFlowDataCashFlowFromOperatingActivitiesSchema = Schema.Schema.Type<
  typeof CashFlowDataCashFlowFromOperatingActivitiesSchema
>

export const CashFlowDataCashFlowFromInvestingActivitiesSchema = Schema.Struct({
  investing_cash_flow: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Investing cash flow',
      jsonSchemaExamples: [3705000000],
    }),
  ),
  cash_flow_from_continuing_investing_activities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash flow from continuing investing activities',
      jsonSchemaExamples: [3705000000],
    }),
  ),
  cash_from_discontinued_investing_activities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash from discontinued investing activities',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  net_other_investing_changes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net other investing changes',
      jsonSchemaExamples: [-1337000000],
    }),
  ),
  interest_received_cfi: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interest received cfi',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  dividends_received_cfi: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Dividends received cfi',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  net_investment_purchase_and_sale: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net investment purchase and sale',
      jsonSchemaExamples: [16001000000],
    }),
  ),
  sale_of_investment: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Sale of investment',
      jsonSchemaExamples: [45514000000],
    }),
  ),
  purchase_of_investment: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Purchase of investment',
      jsonSchemaExamples: [-29513000000],
    }),
  ),
  net_investment_properties_purchase_and_sale: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net investment properties purchase and sale',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  sale_of_investment_properties: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Sale of investment properties',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  purchase_of_investment_properties: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Purchase of investment properties',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  net_business_purchase_and_sale: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net business purchase and sale',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  sale_of_business: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Sale of business', jsonSchemaExamples: [108488000000] }),
  ),
  purchase_of_business: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Purchase of business',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  net_intangibles_purchase_and_sale: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net intangibles purchase and sale',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  sale_of_intangibles: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Sale of intangibles',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  purchase_of_intangibles: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Purchase of intangibles',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  net_ppe_purchase_and_sale: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net ppe purchase and sale',
      jsonSchemaExamples: [-10959000000],
    }),
  ),
  sale_of_ppe: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Sale of ppe', jsonSchemaExamples: [108488000000] }),
  ),
  purchase_of_ppe: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Purchase of ppe', jsonSchemaExamples: [-10959000000] }),
  ),
  capital_expenditure_reported: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Capital expenditure reported',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  capital_expenditure: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Capital expenditure',
      jsonSchemaExamples: [-10959000000],
    }),
  ),
}).annotate({ description: 'Cash flow from investing activities' })

export type CashFlowDataCashFlowFromInvestingActivitiesSchema = Schema.Schema.Type<
  typeof CashFlowDataCashFlowFromInvestingActivitiesSchema
>

export const CashFlowDataCashFlowFromFinancingActivitiesSchema = Schema.Struct({
  financing_cash_flow: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Financing cash flow',
      jsonSchemaExamples: [-108488000000],
    }),
  ),
  cash_flow_from_continuing_financing_activities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash flow from continuing financing activities',
      jsonSchemaExamples: [-108488000000],
    }),
  ),
  cash_from_discontinued_financing_activities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash from discontinued financing activities',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  net_other_financing_charges: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net other financing charges',
      jsonSchemaExamples: [-6012000000],
    }),
  ),
  interest_paid_cff: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interest paid cff',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  proceeds_from_stock_option_exercised: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Proceeds from stock option exercised',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  cash_dividends_paid: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash dividends paid',
      jsonSchemaExamples: [-15025000000],
    }),
  ),
  preferred_stock_dividend_paid: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Preferred stock dividend paid',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  common_stock_dividend_paid: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Common stock dividend paid',
      jsonSchemaExamples: [-15025000000],
    }),
  ),
  net_preferred_stock_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net preferred stock issuance',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  preferred_stock_payments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Preferred stock payments',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  preferred_stock_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Preferred stock issuance',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  net_common_stock_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net common stock issuance',
      jsonSchemaExamples: [-77550000000],
    }),
  ),
  common_stock_payments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Common stock payments',
      jsonSchemaExamples: [-77550000000],
    }),
  ),
  common_stock_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Common stock issuance',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  repurchase_of_capital_stock: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Repurchase of capital stock',
      jsonSchemaExamples: [-77550000000],
    }),
  ),
  net_issuance_payments_of_debt: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net issuance payments of debt',
      jsonSchemaExamples: [-9901000000],
    }),
  ),
  net_short_term_debt_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net short term debt issuance',
      jsonSchemaExamples: [-3978000000],
    }),
  ),
  short_term_debt_payments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Short term debt payments',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  short_term_debt_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Short term debt issuance',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  net_long_term_debt_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net long term debt issuance',
      jsonSchemaExamples: [-5923000000],
    }),
  ),
  long_term_debt_payments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Long term debt payments',
      jsonSchemaExamples: [-11151000000],
    }),
  ),
  long_term_debt_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Long term debt issuance',
      jsonSchemaExamples: [5228000000],
    }),
  ),
  issuance_of_debt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Issuance of debt', jsonSchemaExamples: [5228000000] }),
  ),
  repayment_of_debt: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Repayment of debt',
      jsonSchemaExamples: [-11151000000],
    }),
  ),
  issuance_of_capital_stock: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Issuance of capital stock',
      jsonSchemaExamples: [108488000000],
    }),
  ),
}).annotate({ description: 'Cash flow from financing activities' })

export type CashFlowDataCashFlowFromFinancingActivitiesSchema = Schema.Schema.Type<
  typeof CashFlowDataCashFlowFromFinancingActivitiesSchema
>

export const CashFlowDataSupplementalDataSchema = Schema.Struct({
  interest_paid_supplemental_data: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interest paid supplemental data',
      jsonSchemaExamples: [3803000000],
    }),
  ),
  income_tax_paid_supplemental_data: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Income tax paid supplemental data',
      jsonSchemaExamples: [18679000000],
    }),
  ),
}).annotate({ description: 'Supplemental data' })

export type CashFlowDataSupplementalDataSchema = Schema.Schema.Type<
  typeof CashFlowDataSupplementalDataSchema
>

export const CashFlowDataForeignAndDomesticSalesSchema = Schema.Struct({
  foreign_sales: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Foreign sales', jsonSchemaExamples: [108488000000] }),
  ),
  domestic_sales: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Domestic sales', jsonSchemaExamples: [108488000000] }),
  ),
  adjusted_geography_segment_data: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Adjusted geography segment data',
      jsonSchemaExamples: [108488000000],
    }),
  ),
}).annotate({ description: 'Foreign and domestic sales' })

export type CashFlowDataForeignAndDomesticSalesSchema = Schema.Schema.Type<
  typeof CashFlowDataForeignAndDomesticSalesSchema
>

export const CashFlowDataCashPositionSchema = Schema.Struct({
  beginning_cash_position: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Beginning cash position',
      jsonSchemaExamples: [24977000000],
    }),
  ),
  end_cash_position: Schema.optionalKey(
    Schema.Number.annotate({ description: 'End cash position', jsonSchemaExamples: [30737000000] }),
  ),
  changes_in_cash: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Changes in cash', jsonSchemaExamples: [5760000000] }),
  ),
  other_cash_adjustment_outside_change_in_cash: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other cash adjustment outside change in cash',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  other_cash_adjustment_inside_change_in_cash: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other cash adjustment inside change in cash',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  effect_of_exchange_rate_changes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Effect of exchange rate changes',
      jsonSchemaExamples: [108488000000],
    }),
  ),
}).annotate({ description: 'Cash position' })

export type CashFlowDataCashPositionSchema = Schema.Schema.Type<
  typeof CashFlowDataCashPositionSchema
>

export const CashFlowDataDirectMethodCashFlowSchema = Schema.Struct({
  classes_of_cash_receipts_from_operating_activities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Classes of cash receipts from operating activities',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  other_cash_receipts_from_operating_activities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other cash receipts from operating activities',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  receipts_from_government_grants: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Receipts from government grants',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  receipts_from_customers: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Receipts from customers',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  classes_of_cash_payments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Classes of cash payments',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  other_cash_payments_from_operating_activities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other cash payments from operating activities',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  payments_on_behalf_of_employees: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Payments on behalf of employees',
      jsonSchemaExamples: [108488000000],
    }),
  ),
  payments_to_suppliers_for_goods_and_services: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Payments to suppliers for goods and services',
      jsonSchemaExamples: [108488000000],
    }),
  ),
}).annotate({ description: 'Direct method cash flow' })

export type CashFlowDataDirectMethodCashFlowSchema = Schema.Schema.Type<
  typeof CashFlowDataDirectMethodCashFlowSchema
>

export const CashFlowDataSchema = Schema.Struct({
  fiscal_date: Schema.String.annotate({
    description: 'Date of fiscal period ending',
    jsonSchemaExamples: ['2023-09-30'],
  }),
  year: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Year of the cash flow statement', jsonSchemaExamples: [2024] }),
  ),
  cash_flow_from_operating_activities: Schema.optionalKey(
    CashFlowDataCashFlowFromOperatingActivitiesSchema,
  ),
  cash_flow_from_investing_activities: Schema.optionalKey(
    CashFlowDataCashFlowFromInvestingActivitiesSchema,
  ),
  cash_flow_from_financing_activities: Schema.optionalKey(
    CashFlowDataCashFlowFromFinancingActivitiesSchema,
  ),
  supplemental_data: Schema.optionalKey(CashFlowDataSupplementalDataSchema),
  foreign_and_domestic_sales: Schema.optionalKey(CashFlowDataForeignAndDomesticSalesSchema),
  cash_position: Schema.optionalKey(CashFlowDataCashPositionSchema),
  direct_method_cash_flow: Schema.optionalKey(CashFlowDataDirectMethodCashFlowSchema),
}).annotate({ description: 'CashFlowData represents cash flow data for a specific fiscal date' })

export type CashFlowDataSchema = Schema.Schema.Type<typeof CashFlowDataSchema>

export const CashFlowStructOperatingActivitiesSchema = Schema.Struct({
  net_income: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Returns net income (NI). Calculated as sales minus cost of goods sold',
      jsonSchemaExamples: [34630000000],
    }),
  ),
  depreciation: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents depreciation and amortization measure',
      jsonSchemaExamples: [2697000000],
    }),
  ),
  deferred_taxes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Stands for taxes that are owed but are not due to be paid until a future date',
      jsonSchemaExamples: [682000000],
    }),
  ),
  stock_based_compensation: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to share-based compensation as the way of paying employees, executives, and directors of a company with equity in the business',
      jsonSchemaExamples: [2265000000],
    }),
  ),
  other_non_cash_items: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents other non-cash items',
      jsonSchemaExamples: [167000000],
    }),
  ),
  accounts_receivable: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
      jsonSchemaExamples: [-13746000000],
    }),
  ),
  accounts_payable: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
      jsonSchemaExamples: [19813000000],
    }),
  ),
  other_assets_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents cumulative changes in inventory, other current assets, other current liabilities, and other working capital',
      jsonSchemaExamples: [458000000],
    }),
  ),
  operating_cash_flow: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Returns operating cash flow (OCF) measure representing a total amount of cash generated by company's normal business operations",
      jsonSchemaExamples: [46966000000],
    }),
  ),
}).annotate({ description: 'Operating activities section' })

export type CashFlowStructOperatingActivitiesSchema = Schema.Schema.Type<
  typeof CashFlowStructOperatingActivitiesSchema
>

export const CashFlowStructInvestingActivitiesSchema = Schema.Struct({
  capital_expenditures: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Capital expenditures (CapEx) are funds used by a company to acquire, upgrade, and maintain physical assets (PPE)',
      jsonSchemaExamples: [-2803000000],
    }),
  ),
  net_intangibles: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents purchase of a not physical asset',
      jsonSchemaExamples: [0],
    }),
  ),
  net_acquisitions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to net amount of business purchase and sale',
      jsonSchemaExamples: [0],
    }),
  ),
  purchase_of_investments: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents how much money has been used in making investments, including purchases of physical assets, investments in securities',
      jsonSchemaExamples: [-34913000000],
    }),
  ),
  sale_of_investments: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents how much money has been generated from the sale of securities or assets',
      jsonSchemaExamples: [21984000000],
    }),
  ),
  other_investing_activity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents other investing activity',
      jsonSchemaExamples: [-374000000],
    }),
  ),
  investing_cash_flow: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Returns total amount of cash flow used in investments',
      jsonSchemaExamples: [-16106000000],
    }),
  ),
}).annotate({ description: 'Investing activities section' })

export type CashFlowStructInvestingActivitiesSchema = Schema.Schema.Type<
  typeof CashFlowStructInvestingActivitiesSchema
>

export const CashFlowStructFinancingActivitiesSchema = Schema.Struct({
  long_term_debt_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to the issuance of any financial obligations that extend beyond a 12 months period',
      jsonSchemaExamples: [0],
    }),
  ),
  long_term_debt_payments: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to the payments of any financial obligations that extend beyond a 12 months period',
      jsonSchemaExamples: [0],
    }),
  ),
  short_term_debt_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to the issuance of any financial obligations that are expected to be paid off within a year',
      jsonSchemaExamples: [-1000000000],
    }),
  ),
  common_stock_issuance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents a transaction whereby a company issues its own shares to the marketplace',
      jsonSchemaExamples: [0],
    }),
  ),
  common_stock_repurchase: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents a transaction whereby a company buys back its own shares from the marketplace',
      jsonSchemaExamples: [-20478000000],
    }),
  ),
  common_dividends: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Returns value of payment doled out by a company to its stockholders in the form of periodic distributions of cash',
      jsonSchemaExamples: [-3732000000],
    }),
  ),
  other_financing_charges: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents other financing charges',
      jsonSchemaExamples: [-2949000000],
    }),
  ),
  financing_cash_flow: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Returns cash flow from financing activities (CFF), which shows the net flows of cash that are used to fund the company',
      jsonSchemaExamples: [-28159000000],
    }),
  ),
}).annotate({ description: 'Financing activities section' })

export type CashFlowStructFinancingActivitiesSchema = Schema.Schema.Type<
  typeof CashFlowStructFinancingActivitiesSchema
>

export const CashFlowStructSchema = Schema.Struct({
  fiscal_date: Schema.String.annotate({
    description: 'Date of fiscal period ending',
    jsonSchemaExamples: ['2021-12-31'],
  }),
  quarter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fiscal quarter. Visible when `&period=quarterly`',
      jsonSchemaExamples: ['1'],
    }),
  ),
  year: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Fiscal year', jsonSchemaExamples: [2022] }),
  ),
  operating_activities: Schema.optionalKey(CashFlowStructOperatingActivitiesSchema),
  investing_activities: Schema.optionalKey(CashFlowStructInvestingActivitiesSchema),
  financing_activities: Schema.optionalKey(CashFlowStructFinancingActivitiesSchema),
  end_cash_position: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Returns the amount of cash a company has when adding the change in cash and beginning cash balance for the current fiscal period',
      jsonSchemaExamples: [38630000000],
    }),
  ),
  income_tax_paid: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to supplemental data about income tax paid',
      jsonSchemaExamples: [5235000000],
    }),
  ),
  interest_paid: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to supplemental data about interest paid',
      jsonSchemaExamples: [531000000],
    }),
  ),
  free_cash_flow: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents the cash a company generates after accounting for cash outflows to support operations and maintain its capital assets',
      jsonSchemaExamples: [49769000000],
    }),
  ),
})

export type CashFlowStructSchema = Schema.Schema.Type<typeof CashFlowStructSchema>

export const CommoditiesResponseItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Currency pair according to ISO 4217 standard codes with slash(/) delimiter',
    jsonSchemaExamples: ['XAU/USD'],
  }),
  name: Schema.String.annotate({
    description: 'Full name of the instrument',
    jsonSchemaExamples: ['Gold Spot'],
  }),
  category: Schema.String.annotate({
    description: 'Category of commodity',
    jsonSchemaExamples: ['Precious Metal'],
  }),
  description: Schema.String.annotate({ description: 'Short description of the commodity' }),
}).annotate({ description: 'CommoditiesResponseItem represents details of a commodity' })

export type CommoditiesResponseItemSchema = Schema.Schema.Type<typeof CommoditiesResponseItemSchema>

export const CountryResponseItemSchema = Schema.Struct({
  iso2: Schema.String.annotate({
    description: 'Two-letter country code defined in ISO 3166',
    jsonSchemaExamples: ['US'],
  }),
  iso3: Schema.String.annotate({
    description: 'Three-letter country code defined in ISO 3166',
    jsonSchemaExamples: ['USA'],
  }),
  numeric: Schema.String.annotate({
    description: 'Numeric country code defined in ISO 3166',
    jsonSchemaExamples: ['840'],
  }),
  name: Schema.String.annotate({
    description: 'The full name of country',
    jsonSchemaExamples: ['United States'],
  }),
  official_name: Schema.String.annotate({
    description: 'Official name of country',
    jsonSchemaExamples: ['United States of America'],
  }),
  capital: Schema.String.annotate({
    description: 'Capital of country',
    jsonSchemaExamples: ['Washington D.C.'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of country',
    jsonSchemaExamples: ['USD'],
  }),
}).annotate({ description: 'CountryResponseItem represents details of a country' })

export type CountryResponseItemSchema = Schema.Schema.Type<typeof CountryResponseItemSchema>

export const CrossListingsItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker symbol of instrument',
    jsonSchemaExamples: ['NVDA'],
  }),
  name: Schema.String.annotate({
    description: 'Name of symbol',
    jsonSchemaExamples: ['NVIDIA Corp'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNGS'],
  }),
}).annotate({ description: 'Represents details of a cross listing' })

export type CrossListingsItemSchema = Schema.Schema.Type<typeof CrossListingsItemSchema>

export const CrossListingsResultSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of cross listings found', jsonSchemaExamples: [4] }),
  list: Schema.Array(CrossListingsItemSchema).annotate({
    description: 'List of cross listings',
    jsonSchemaExamples: [
      [
        { exchange: 'NASDAQ', mic_code: 'XNGS', name: 'NVIDIA Corporation', symbol: 'NVDA' },
        { exchange: 'VSE', mic_code: 'XWBO', name: 'NVIDIA Corporation', symbol: 'NVDA' },
        { exchange: 'BVS', mic_code: 'XSGO', name: 'NVIDIA Corporation', symbol: 'NVDACL' },
        { exchange: 'BVS', mic_code: 'XSGO', name: 'NVIDIA Corporation', symbol: 'NVDA' },
      ],
    ],
  }),
}).annotate({ description: 'Represents the result of cross listings' })

export type CrossListingsResultSchema = Schema.Schema.Type<typeof CrossListingsResultSchema>

export const CrossMetaSchema = Schema.Struct({
  base_instrument: Schema.String.annotate({
    description: 'Base instrument symbol',
    jsonSchemaExamples: ['JPY/USD'],
  }),
  base_currency: Schema.String.annotate({ description: 'Base currency' }),
  base_exchange: Schema.String.annotate({
    description: 'Base exchange',
    jsonSchemaExamples: ['PHYSICAL CURRENCY'],
  }),
  interval: Schema.String.annotate({
    description: 'Interval between two consecutive points in time series',
    jsonSchemaExamples: ['1min'],
  }),
  quote_instrument: Schema.String.annotate({
    description: 'Quote instrument symbol',
    jsonSchemaExamples: ['BTC/USD'],
  }),
  quote_currency: Schema.String.annotate({ description: 'Quote currency' }),
  quote_exchange: Schema.String.annotate({
    description: 'Quote exchange',
    jsonSchemaExamples: ['Coinbase Pro'],
  }),
}).annotate({ description: 'Json object with request general information' })

export type CrossMetaSchema = Schema.Schema.Type<typeof CrossMetaSchema>

export const CryptocurrencyExchangesResponseItemSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of cryptocurrency exchange',
    jsonSchemaExamples: ['Binance'],
  }),
})

export type CryptocurrencyExchangesResponseItemSchema = Schema.Schema.Type<
  typeof CryptocurrencyExchangesResponseItemSchema
>

export const CryptocurrencyResponseItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Cryptocurrency pair codes with slash(/) delimiter',
    jsonSchemaExamples: ['BTC/USD'],
  }),
  available_exchanges: Schema.Array(Schema.String).annotate({
    description: 'List of exchanges where the cryptocurrency is available',
    jsonSchemaExamples: [
      ['ABCC', 'Allcoin', 'BTC-Alpha', 'BTCTurk', 'Bibox', 'n.exchange', 'p2pb2b', 'xBTCe'],
    ],
  }),
  currency_base: Schema.String.annotate({
    description: 'Base currency of the cryptocurrency pair',
    jsonSchemaExamples: ['Bitcoin'],
  }),
  currency_quote: Schema.String.annotate({
    description: 'Quote currency of the cryptocurrency pair',
    jsonSchemaExamples: ['US Dollar'],
  }),
}).annotate({ description: 'CryptocurrencyResponseItem represents details of a cryptocurrency' })

export type CryptocurrencyResponseItemSchema = Schema.Schema.Type<
  typeof CryptocurrencyResponseItemSchema
>

export const DirectHolderItemSchema = Schema.Struct({
  entity_name: Schema.String.annotate({
    description: 'Refers to the legal name of the institution',
    jsonSchemaExamples: ['Public Investment Fund (Investment Company)'],
  }),
  date_reported: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Refers to date reported',
      jsonSchemaExamples: ['2025-03-13'],
    }),
  ),
  shares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to the number of shares owned',
        jsonSchemaExamples: [53600000],
      }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Total value of shares owned, calculated by multiplying `shares` by the current price',
        jsonSchemaExamples: [43148000000],
      }),
  ),
  percent_held: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents the percentage of shares outstanding that are owned by the financial institution',
      jsonSchemaExamples: [0],
    }),
  ),
})

export type DirectHolderItemSchema = Schema.Schema.Type<typeof DirectHolderItemSchema>

export const DividendsCalendarItemSchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ticker symbol of instrument',
      jsonSchemaExamples: ['MSFT'],
    }),
  ),
  mic_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      jsonSchemaExamples: ['XNGS'],
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Exchange where instrument is traded',
      jsonSchemaExamples: ['NASDAQ'],
    }),
  ),
  ex_date: Schema.String.annotate({
    description: 'Stands for the ex date',
    jsonSchemaExamples: ['2024-02-14'],
  }),
  amount: Schema.Number.annotate({
    description: 'Dividend payment amount',
    jsonSchemaExamples: [0.75],
  }),
}).annotate({ description: 'DividendsCalendarItem represents details of a dividend' })

export type DividendsCalendarItemSchema = Schema.Schema.Type<typeof DividendsCalendarItemSchema>

export const ETFsListResponseItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Instrument symbol (ticker)',
    jsonSchemaExamples: ['IVV'],
  }),
  name: Schema.String.annotate({
    description: 'Full name of the fund',
    jsonSchemaExamples: ['iShares Core S&P 500 ETF'],
  }),
  country: Schema.String.annotate({
    description: 'Country of fund incorporation',
    jsonSchemaExamples: ['United States'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  fund_family: Schema.String.annotate({
    description: 'Investment company that manages the fund',
    jsonSchemaExamples: ['iShares'],
  }),
  fund_type: Schema.String.annotate({
    description: 'Type of fund',
    jsonSchemaExamples: ['Large Blend'],
  }),
})

export type ETFsListResponseItemSchema = Schema.Schema.Type<typeof ETFsListResponseItemSchema>

export const EarningsItemSchema = Schema.Struct({
  date: Schema.String.annotate({
    description: 'Date of earning release',
    jsonSchemaExamples: ['2020-04-30'],
  }),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time of earning release, can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
      jsonSchemaExamples: ['After Hours'],
    }),
  ),
  eps_estimate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Analyst estimate of the future company earning',
      jsonSchemaExamples: [2.09],
    }),
  ),
  eps_actual: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Actual value of reported earning',
      jsonSchemaExamples: [2.55],
    }),
  ),
  difference: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Delta between `eps_actual` and `eps_estimate`',
      jsonSchemaExamples: [0.46],
    }),
  ),
  surprise_prc: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Surprise in the percentage of the `eps_actual` related to `eps_estimate`',
      jsonSchemaExamples: [22.01],
    }),
  ),
})

export type EarningsItemSchema = Schema.Schema.Type<typeof EarningsItemSchema>

export const EdgarFilingFileSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'File name',
    jsonSchemaExamples: ['primary_doc.html'],
  }),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File size', jsonSchemaExamples: [2980] }),
  ),
  type: Schema.String.annotate({ description: 'File type', jsonSchemaExamples: ['144'] }),
  url: Schema.String.annotate({
    description: 'File full url',
    jsonSchemaExamples: [
      'https://www.sec.gov/Archives/edgar/data/1711463/000197185724000581/primary_doc.xml',
    ],
  }),
}).annotate({ description: 'Filing file object' })

export type EdgarFilingFileSchema = Schema.Schema.Type<typeof EdgarFilingFileSchema>

export const EdgarFilingValueSchema = Schema.Struct({
  cik: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'CIK code', jsonSchemaExamples: [1711463] }),
  filed_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Filing date in UNIX timestamp', jsonSchemaExamples: [1726617600] }),
  files: Schema.optionalKey(
    Schema.Array(EdgarFilingFileSchema).annotate({ description: 'Filing files' }),
  ),
  filing_url: Schema.String.annotate({
    description: 'Full URL of the filing',
    jsonSchemaExamples: [
      'https://www.sec.gov/Archives/edgar/data/1711463/0001971857-24-000581-index.htm',
    ],
  }),
  form_type: Schema.String.annotate({
    description: 'Filing form type',
    jsonSchemaExamples: ['144'],
  }),
  ticker: Schema.Array(Schema.String).annotate({
    description: 'Ticker symbols associated with the filing',
    jsonSchemaExamples: [['AAPL']],
  }),
}).annotate({ description: 'Filing value object' })

export type EdgarFilingValueSchema = Schema.Schema.Type<typeof EdgarFilingValueSchema>

export const EtfResponseItemAccessSchema = Schema.Struct({
  global: Schema.String.annotate({
    description: 'Level of access to the symbol',
    jsonSchemaExamples: ['Basic'],
  }),
  plan: Schema.String.annotate({
    description: 'The individual plan name for the symbol',
    jsonSchemaExamples: ['Basic'],
  }),
  plan_business: Schema.String.annotate({
    description: 'The business plan name for the symbol',
    jsonSchemaExamples: ['Basic'],
  }),
}).annotate({
  description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
})

export type EtfResponseItemAccessSchema = Schema.Schema.Type<typeof EtfResponseItemAccessSchema>

export const EtfResponseItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Instrument symbol (ticker)',
    jsonSchemaExamples: ['SPY'],
  }),
  name: Schema.String.annotate({
    description: 'Full name of the ETF',
    jsonSchemaExamples: ['SPDR S&P 500 ETF Trust'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of the ETF according to the ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where the ETF is traded',
    jsonSchemaExamples: ['NYSE'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['ARCX'],
  }),
  country: Schema.String.annotate({
    description: 'Country where the ETF is located',
    jsonSchemaExamples: ['United States'],
  }),
  figi_code: Schema.String.annotate({
    description: 'Financial instrument global identifier (FIGI)',
    jsonSchemaExamples: ['BBG000BDTF76'],
  }),
  cfi_code: Schema.String.annotate({
    description: 'Classification of Financial Instruments (CFI)',
    jsonSchemaExamples: ['CECILU'],
  }),
  isin: Schema.String.annotate({
    description:
      'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
    jsonSchemaExamples: ['US78462F1030'],
  }),
  cusip: Schema.String.annotate({
    description:
      'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
    jsonSchemaExamples: ['037833100'],
  }),
  access: Schema.optionalKey(EtfResponseItemAccessSchema),
}).annotate({ description: 'EtfResponseItem represents details of an ETF' })

export type EtfResponseItemSchema = Schema.Schema.Type<typeof EtfResponseItemSchema>

export const ExchangeScheduleSessionSchema = Schema.Struct({
  open_time: Schema.String.annotate({
    description: 'Opening time of the session',
    jsonSchemaExamples: ['04:00:00'],
  }),
  close_time: Schema.String.annotate({
    description: 'Closing time of the session',
    jsonSchemaExamples: ['09:30:00'],
  }),
  session_name: Schema.String.annotate({
    description: 'Name of the session',
    jsonSchemaExamples: ['Pre market'],
  }),
  session_type: Schema.String.annotate({
    description: 'Type of the session',
    jsonSchemaExamples: ['pre'],
  }),
}).annotate({ description: 'ExchangeScheduleSession represents a trading session' })

export type ExchangeScheduleSessionSchema = Schema.Schema.Type<typeof ExchangeScheduleSessionSchema>

export const ExchangeScheduleResponseItemSchema = Schema.Struct({
  title: Schema.String.annotate({
    description: 'Official name of exchange',
    jsonSchemaExamples: ['NASDAQ/NGS (Global Select Market)'],
  }),
  name: Schema.String.annotate({ description: 'Name of exchange', jsonSchemaExamples: ['NASDAQ'] }),
  code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNYS'],
  }),
  country: Schema.String.annotate({
    description: 'Country to which stock exchange belongs to',
    jsonSchemaExamples: ['United States'],
  }),
  time_zone: Schema.String.annotate({
    description: 'Time zone where exchange is located',
    jsonSchemaExamples: ['America/New_York'],
  }),
  sessions: Schema.Array(ExchangeScheduleSessionSchema).annotate({
    description: 'Exchange trading hours',
  }),
}).annotate({
  description: 'ExchangeScheduleResponseItem represents details of an exchange schedule',
})

export type ExchangeScheduleResponseItemSchema = Schema.Schema.Type<
  typeof ExchangeScheduleResponseItemSchema
>

export const ExchangesResponseItemAccessSchema = Schema.Struct({
  global: Schema.String.annotate({
    description: 'Level of access to the symbol',
    jsonSchemaExamples: ['Pro'],
  }),
  plan: Schema.String.annotate({
    description: 'The individual plan name for the symbol',
    jsonSchemaExamples: ['Pro'],
  }),
  plan_business: Schema.String.annotate({
    description: 'The business plan name for the symbol',
    jsonSchemaExamples: ['Venture'],
  }),
}).annotate({
  description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
})

export type ExchangesResponseItemAccessSchema = Schema.Schema.Type<
  typeof ExchangesResponseItemAccessSchema
>

export const ExchangesResponseItemSchema = Schema.Struct({
  title: Schema.String.annotate({
    description: 'Title of exchange',
    jsonSchemaExamples: ['Argentinian Stock Exchange'],
  }),
  name: Schema.String.annotate({ description: 'Name of exchange', jsonSchemaExamples: ['BCBA'] }),
  code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XBUE'],
  }),
  country: Schema.String.annotate({
    description: 'Country to which stock exchange belongs to',
    jsonSchemaExamples: ['Argentina'],
  }),
  timezone: Schema.String.annotate({
    description: 'Time zone where exchange is located',
    jsonSchemaExamples: ['America/Argentina/Buenos_Aires'],
  }),
  access: Schema.optionalKey(ExchangesResponseItemAccessSchema),
}).annotate({ description: 'ExchangesResponseItem represents details of an exchange' })

export type ExchangesResponseItemSchema = Schema.Schema.Type<typeof ExchangesResponseItemSchema>

export const ForexResponseItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Currency pair according to ISO 4217 standard codes with slash(/) delimiter',
    jsonSchemaExamples: ['EUR/USD'],
  }),
  currency_group: Schema.String.annotate({
    description:
      'Group to which currency pair belongs to, could be: Major, Minor, Exotic and Exotic-Cross',
    jsonSchemaExamples: ['Major'],
  }),
  currency_base: Schema.String.annotate({
    description: 'Base currency name according to ISO 4217 standard',
    jsonSchemaExamples: ['EUR'],
  }),
  currency_quote: Schema.String.annotate({
    description: 'Quote currency name according to ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
}).annotate({ description: 'ForexResponseItem represents details of a forex pair' })

export type ForexResponseItemSchema = Schema.Schema.Type<typeof ForexResponseItemSchema>

export const FundHolderItemSchema = Schema.Struct({
  entity_name: Schema.String.annotate({
    description: 'Refers to the legal name of the institution',
    jsonSchemaExamples: ['VANGUARD INDEX FUNDS-Vanguard Total Stock Market Index Fund'],
  }),
  date_reported: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Refers to date reported',
      jsonSchemaExamples: ['2025-09-30'],
    }),
  ),
  shares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to the number of shares owned',
        jsonSchemaExamples: [467135722],
      }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Total value of shares owned, calculated by multiplying `shares` by the current price',
        jsonSchemaExamples: [129695568698],
      }),
  ),
  percent_held: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents the percentage of shares outstanding that are owned by the financial institution',
      jsonSchemaExamples: [0.031600002],
    }),
  ),
})

export type FundHolderItemSchema = Schema.Schema.Type<typeof FundHolderItemSchema>

export const FundResponseItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Instrument symbol (ticker)',
    jsonSchemaExamples: ['DIVI'],
  }),
  name: Schema.String.annotate({
    description: 'Full name of the fund',
    jsonSchemaExamples: ['AdvisorShares Athena High Dividend ETF'],
  }),
  country: Schema.String.annotate({
    description: 'Country where the fund is located',
    jsonSchemaExamples: ['United States'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of the fund according to the ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where the fund is traded',
    jsonSchemaExamples: ['NYSE'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['ARCX'],
  }),
  type: Schema.String.annotate({ description: 'Type of the fund', jsonSchemaExamples: ['ETF'] }),
  figi_code: Schema.String.annotate({
    description: 'Financial instrument global identifier (FIGI)',
    jsonSchemaExamples: ['BBG00161BCW4'],
  }),
  cfi_code: Schema.String.annotate({
    description: 'Classification of Financial Instruments (CFI)',
    jsonSchemaExamples: ['CECILU'],
  }),
  isin: Schema.String.annotate({
    description:
      'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
    jsonSchemaExamples: ['GB00B65TLW28'],
  }),
  cusip: Schema.String.annotate({
    description:
      'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
    jsonSchemaExamples: ['35473P108'],
  }),
  access: Schema.optionalKey(EtfResponseItemAccessSchema),
}).annotate({ description: 'FundResponseItem represents details of a fund' })

export type FundResponseItemSchema = Schema.Schema.Type<typeof FundResponseItemSchema>

export const GetAssetsResponseItemSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Currency code', jsonSchemaExamples: ['AUD'] }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the asset',
      jsonSchemaExamples: ['Australian Dollar'],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Icon of the asset',
      jsonSchemaExamples: ['https://twelvedata.com/icons/AUD.svg'],
    }),
  ),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code, e.g. DIGITAL_CURRENCY, PHYSICAL_CURRENCY, etc.',
    jsonSchemaExamples: ['PHYSICAL_CURRENCY'],
  }),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency symbol', jsonSchemaExamples: ['A$'] }),
  ),
})

export type GetAssetsResponseItemSchema = Schema.Schema.Type<typeof GetAssetsResponseItemSchema>

export const IncomeStatementBlockOperatingExpenseSchema = Schema.Struct({
  research_and_development: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to research & development (R&D) expenses',
        jsonSchemaExamples: [6306000000],
      }),
  ),
  selling_general_and_administrative: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to selling, general and administrative (SG&A) expenses',
        jsonSchemaExamples: [6449000000],
      }),
  ),
  other_operating_expenses: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Refers to other operating expenses', jsonSchemaExamples: [0] }),
  ),
}).annotate({ description: 'Operating expense details' })

export type IncomeStatementBlockOperatingExpenseSchema = Schema.Schema.Type<
  typeof IncomeStatementBlockOperatingExpenseSchema
>

export const IncomeStatementBlockNonOperatingInterestSchema = Schema.Struct({
  income: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to non-operating interest income',
        jsonSchemaExamples: [650000000],
      }),
  ),
  expense: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to non-operating interest expense',
        jsonSchemaExamples: [694000000],
      }),
  ),
}).annotate({ description: 'Non-operating interest details' })

export type IncomeStatementBlockNonOperatingInterestSchema = Schema.Schema.Type<
  typeof IncomeStatementBlockNonOperatingInterestSchema
>

export const IncomeStatementBlockSchema = Schema.Struct({
  fiscal_date: Schema.String.annotate({
    description: 'Date of fiscal period ending',
    jsonSchemaExamples: ['2021-12-31'],
  }),
  quarter: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Fiscal quarter. Visible when `&period=quarterly`',
        jsonSchemaExamples: [1],
      }),
  ),
  year: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Fiscal year', jsonSchemaExamples: [2022] }),
  ),
  sales: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to total reported revenue',
        jsonSchemaExamples: [123945000000],
      }),
  ),
  cost_of_goods: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Refers to cost of revenue', jsonSchemaExamples: [69702000000] }),
  ),
  gross_profit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to net gross profit: `sales` - `cost_of_goods`',
        jsonSchemaExamples: [54243000000],
      }),
  ),
  operating_expense: Schema.optionalKey(IncomeStatementBlockOperatingExpenseSchema),
  operating_income: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Refers to net operating income: `gross_profit` - `research_and_development` - `selling_general_and_administrative`',
        jsonSchemaExamples: [41488000000],
      }),
  ),
  non_operating_interest: Schema.optionalKey(IncomeStatementBlockNonOperatingInterestSchema),
  other_income_expense: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to other incomes or expenses',
        jsonSchemaExamples: [-203000000],
      }),
  ),
  pretax_income: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Refers to earnings before tax: `operating_income` + `net_non_operating_interest` - `other_income_expense`',
        jsonSchemaExamples: [41241000000],
      }),
  ),
  income_tax: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Refers to a tax provision', jsonSchemaExamples: [6611000000] }),
  ),
  net_income: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to net income: `pretax_income` - `income_tax`',
        jsonSchemaExamples: [34630000000],
      }),
  ),
  eps_basic: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to earnings per share (EPS)',
      jsonSchemaExamples: [2.11],
    }),
  ),
  eps_diluted: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to diluted earnings per share (EPS)',
      jsonSchemaExamples: [2.1],
    }),
  ),
  basic_shares_outstanding: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers for the shares outstanding held by all its shareholders',
        jsonSchemaExamples: [16391724000],
      }),
  ),
  diluted_shares_outstanding: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Refers to the total number of shares a company would have if all dilutive securities were exercised and converted into shares',
        jsonSchemaExamples: [16391724000],
      }),
  ),
  ebit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to earnings before interest and taxes (EBIT) measure',
        jsonSchemaExamples: [41488000000],
      }),
  ),
  ebitda: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure',
        jsonSchemaExamples: [44632000000],
      }),
  ),
  net_income_continuous_operations: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Refers to the after-tax earnings that a business has generated from its operational activities',
        jsonSchemaExamples: [0],
      }),
  ),
  minority_interests: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to amount of minority interests paid out',
        jsonSchemaExamples: [0],
      }),
  ),
  preferred_stock_dividends: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "Refers to dividend that is allocated to and paid on a company's preferred shares",
        jsonSchemaExamples: [0],
      }),
  ),
})

export type IncomeStatementBlockSchema = Schema.Schema.Type<typeof IncomeStatementBlockSchema>

export const IncomeStatementItemRevenueSchema = Schema.Struct({
  total_revenue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total revenue', jsonSchemaExamples: [383285000000] }),
  ),
  operating_revenue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Operating revenue',
      jsonSchemaExamples: [383285000000],
    }),
  ),
}).annotate({ description: 'Revenue information' })

export type IncomeStatementItemRevenueSchema = Schema.Schema.Type<
  typeof IncomeStatementItemRevenueSchema
>

export const IncomeStatementItemGrossProfitCostOfRevenueSchema = Schema.Struct({
  cost_of_revenue_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cost of revenue value',
      jsonSchemaExamples: [214137000000],
    }),
  ),
  excise_taxes: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Excise taxes', jsonSchemaExamples: [214137000000] }),
  ),
  reconciled_cost_of_revenue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Reconciled cost of revenue',
      jsonSchemaExamples: [214137000000],
    }),
  ),
}).annotate({ description: 'Cost of revenue information' })

export type IncomeStatementItemGrossProfitCostOfRevenueSchema = Schema.Schema.Type<
  typeof IncomeStatementItemGrossProfitCostOfRevenueSchema
>

export const IncomeStatementItemGrossProfitSchema = Schema.Struct({
  gross_profit_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Gross profit value',
      jsonSchemaExamples: [169148000000],
    }),
  ),
  cost_of_revenue: Schema.optionalKey(IncomeStatementItemGrossProfitCostOfRevenueSchema),
}).annotate({ description: 'Gross profit information' })

export type IncomeStatementItemGrossProfitSchema = Schema.Schema.Type<
  typeof IncomeStatementItemGrossProfitSchema
>

export const IncomeStatementItemOperatingIncomeSchema = Schema.Struct({
  operating_income_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Operating income value',
      jsonSchemaExamples: [114301000000],
    }),
  ),
  total_operating_income_as_reported: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total operating income as reported',
      jsonSchemaExamples: [114301000000],
    }),
  ),
  operating_expense: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Operating expense', jsonSchemaExamples: [54847000000] }),
  ),
  other_operating_expenses: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other operating expenses',
      jsonSchemaExamples: [114301000000],
    }),
  ),
  total_expenses: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total expenses', jsonSchemaExamples: [268984000000] }),
  ),
}).annotate({ description: 'Operating income information' })

export type IncomeStatementItemOperatingIncomeSchema = Schema.Schema.Type<
  typeof IncomeStatementItemOperatingIncomeSchema
>

export const IncomeStatementItemNetIncomeSchema = Schema.Struct({
  net_income_value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Net income value', jsonSchemaExamples: [96995000000] }),
  ),
  net_income_common_stockholders: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net income common stockholders',
      jsonSchemaExamples: [96995000000],
    }),
  ),
  net_income_including_noncontrolling_interests: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net income including noncontrolling interests',
      jsonSchemaExamples: [96995000000],
    }),
  ),
  net_income_from_tax_loss_carryforward: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net income from tax loss carryforward',
      jsonSchemaExamples: [96995000000],
    }),
  ),
  net_income_extraordinary: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net income extraordinary',
      jsonSchemaExamples: [96995000000],
    }),
  ),
  net_income_discontinuous_operations: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net income discontinuous operations',
      jsonSchemaExamples: [96995000000],
    }),
  ),
  net_income_continuous_operations: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net income continuous operations',
      jsonSchemaExamples: [96995000000],
    }),
  ),
  net_income_from_continuing_operation_net_minority_interest: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net income from continuing operation net minority interest',
      jsonSchemaExamples: [96995000000],
    }),
  ),
  net_income_from_continuing_and_discontinued_operation: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net income from continuing and discontinued operation',
      jsonSchemaExamples: [96995000000],
    }),
  ),
  normalized_income: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Normalized income', jsonSchemaExamples: [96995000000] }),
  ),
  minority_interests: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Minority interests',
      jsonSchemaExamples: [96995000000],
    }),
  ),
}).annotate({ description: 'Net income information' })

export type IncomeStatementItemNetIncomeSchema = Schema.Schema.Type<
  typeof IncomeStatementItemNetIncomeSchema
>

export const IncomeStatementItemEarningsPerShareSchema = Schema.Struct({
  diluted_eps: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Diluted EPS', jsonSchemaExamples: [6.13] }),
  ),
  basic_eps: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Basic EPS', jsonSchemaExamples: [6.16] }),
  ),
  continuing_and_discontinued_diluted_eps: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Continuing and discontinued diluted EPS',
      jsonSchemaExamples: [6.16],
    }),
  ),
  continuing_and_discontinued_basic_eps: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Continuing and discontinued basic EPS',
      jsonSchemaExamples: [6.16],
    }),
  ),
  normalized_diluted_eps: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Normalized diluted EPS', jsonSchemaExamples: [6.16] }),
  ),
  normalized_basic_eps: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Normalized basic EPS', jsonSchemaExamples: [6.16] }),
  ),
  reported_normalized_diluted_eps: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Reported normalized diluted EPS',
      jsonSchemaExamples: [6.16],
    }),
  ),
  reported_normalized_basic_eps: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Reported normalized basic EPS',
      jsonSchemaExamples: [6.16],
    }),
  ),
  diluted_eps_other_gains_losses: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Diluted EPS other gains losses',
      jsonSchemaExamples: [6.16],
    }),
  ),
  tax_loss_carryforward_diluted_eps: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Tax loss carryforward diluted EPS',
      jsonSchemaExamples: [6.16],
    }),
  ),
  diluted_accounting_change: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Diluted accounting change',
      jsonSchemaExamples: [6.16],
    }),
  ),
  diluted_extraordinary: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Diluted extraordinary', jsonSchemaExamples: [6.16] }),
  ),
  diluted_discontinuous_operations: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Diluted discontinuous operations',
      jsonSchemaExamples: [6.16],
    }),
  ),
  diluted_continuous_operations: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Diluted continuous operations',
      jsonSchemaExamples: [6.16],
    }),
  ),
  basic_eps_other_gains_losses: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Basic EPS other gains losses',
      jsonSchemaExamples: [6.16],
    }),
  ),
  tax_loss_carryforward_basic_eps: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Tax loss carryforward basic EPS',
      jsonSchemaExamples: [6.16],
    }),
  ),
  basic_accounting_change: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Basic accounting change', jsonSchemaExamples: [6.16] }),
  ),
  basic_extraordinary: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Basic extraordinary', jsonSchemaExamples: [6.16] }),
  ),
  basic_discontinuous_operations: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Basic discontinuous operations',
      jsonSchemaExamples: [6.16],
    }),
  ),
  basic_continuous_operations: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Basic continuous operations',
      jsonSchemaExamples: [6.16],
    }),
  ),
  diluted_ni_avail_to_common_stockholders: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Diluted NI available to common stockholders',
      jsonSchemaExamples: [96995000000],
    }),
  ),
  average_dilution_earnings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average dilution earnings',
      jsonSchemaExamples: [96995000000],
    }),
  ),
}).annotate({ description: 'Earnings per share information' })

export type IncomeStatementItemEarningsPerShareSchema = Schema.Schema.Type<
  typeof IncomeStatementItemEarningsPerShareSchema
>

export const IncomeStatementItemExpensesSchema = Schema.Struct({
  total_expenses: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total expenses', jsonSchemaExamples: [268984000000] }),
  ),
  selling_general_and_administration_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Selling general and administration expense',
      jsonSchemaExamples: [24932000000],
    }),
  ),
  selling_and_marketing_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Selling and marketing expense',
      jsonSchemaExamples: [24932000000],
    }),
  ),
  general_and_administrative_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'General and administrative expense',
      jsonSchemaExamples: [24932000000],
    }),
  ),
  other_general_and_administrative_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other general and administrative expense',
      jsonSchemaExamples: [24932000000],
    }),
  ),
  depreciation_amortization_depletion_income_statement: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Depreciation amortization depletion income statement',
      jsonSchemaExamples: [29915000000],
    }),
  ),
  research_and_development_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Research and development expense',
      jsonSchemaExamples: [29915000000],
    }),
  ),
  insurance_and_claims_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Insurance and claims expense',
      jsonSchemaExamples: [29915000000],
    }),
  ),
  rent_and_landing_fees: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Rent and landing fees',
      jsonSchemaExamples: [29915000000],
    }),
  ),
  salaries_and_wages_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Salaries and wages expense',
      jsonSchemaExamples: [29915000000],
    }),
  ),
  rent_expense_supplemental: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Rent expense supplemental',
      jsonSchemaExamples: [29915000000],
    }),
  ),
  provision_for_doubtful_accounts: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Provision for doubtful accounts',
      jsonSchemaExamples: [29915000000],
    }),
  ),
}).annotate({ description: 'Expenses information' })

export type IncomeStatementItemExpensesSchema = Schema.Schema.Type<
  typeof IncomeStatementItemExpensesSchema
>

export const IncomeStatementItemInterestIncomeAndExpenseSchema = Schema.Struct({
  interest_income: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Interest income', jsonSchemaExamples: [3750000000] }),
  ),
  interest_expense: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Interest expense', jsonSchemaExamples: [3933000000] }),
  ),
  net_interest_income: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net interest income',
      jsonSchemaExamples: [-183000000],
    }),
  ),
  net_non_operating_interest_income_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net non operating interest income expense',
      jsonSchemaExamples: [-183000000],
    }),
  ),
  interest_expense_non_operating: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interest expense non operating',
      jsonSchemaExamples: [3933000000],
    }),
  ),
  interest_income_non_operating: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interest income non operating',
      jsonSchemaExamples: [3750000000],
    }),
  ),
}).annotate({ description: 'Interest income and expense information' })

export type IncomeStatementItemInterestIncomeAndExpenseSchema = Schema.Schema.Type<
  typeof IncomeStatementItemInterestIncomeAndExpenseSchema
>

export const IncomeStatementItemOtherIncomeAndExpensesSchema = Schema.Struct({
  other_income_expense: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other income expense',
      jsonSchemaExamples: [-382000000],
    }),
  ),
  other_non_operating_income_expenses: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other non operating income expenses',
      jsonSchemaExamples: [-382000000],
    }),
  ),
  special_income_charges: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Special income charges',
      jsonSchemaExamples: [382000000],
    }),
  ),
  gain_on_sale_of_ppe: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Gain on sale of PPE', jsonSchemaExamples: [382000000] }),
  ),
  gain_on_sale_of_business: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Gain on sale of business',
      jsonSchemaExamples: [382000000],
    }),
  ),
  gain_on_sale_of_security: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Gain on sale of security',
      jsonSchemaExamples: [382000000],
    }),
  ),
  other_special_charges: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other special charges',
      jsonSchemaExamples: [382000000],
    }),
  ),
  write_off: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Write off', jsonSchemaExamples: [382000000] }),
  ),
  impairment_of_capital_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Impairment of capital assets',
      jsonSchemaExamples: [382000000],
    }),
  ),
  restructuring_and_merger_acquisition: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Restructuring and merger acquisition',
      jsonSchemaExamples: [382000000],
    }),
  ),
  securities_amortization: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Securities amortization',
      jsonSchemaExamples: [382000000],
    }),
  ),
  earnings_from_equity_interest: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Earnings from equity interest',
      jsonSchemaExamples: [382000000],
    }),
  ),
  earnings_from_equity_interest_net_of_tax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Earnings from equity interest net of tax',
      jsonSchemaExamples: [382000000],
    }),
  ),
  total_other_finance_cost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total other finance cost',
      jsonSchemaExamples: [382000000],
    }),
  ),
}).annotate({ description: 'Other income and expenses information' })

export type IncomeStatementItemOtherIncomeAndExpensesSchema = Schema.Schema.Type<
  typeof IncomeStatementItemOtherIncomeAndExpensesSchema
>

export const IncomeStatementItemTaxesSchema = Schema.Struct({
  tax_provision: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tax provision', jsonSchemaExamples: [16741000000] }),
  ),
  tax_effect_of_unusual_items: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tax effect of unusual items', jsonSchemaExamples: [0] }),
  ),
  tax_rate_for_calculations: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Tax rate for calculations',
      jsonSchemaExamples: [0.147],
    }),
  ),
  other_taxes: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Other taxes', jsonSchemaExamples: [0] }),
  ),
}).annotate({ description: 'Taxes information' })

export type IncomeStatementItemTaxesSchema = Schema.Schema.Type<
  typeof IncomeStatementItemTaxesSchema
>

export const IncomeStatementItemDepreciationAndAmortizationSchema = Schema.Struct({
  depreciation_amortization_depletion: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Depreciation amortization depletion',
      jsonSchemaExamples: [129188000000],
    }),
  ),
  amortization_of_intangibles: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Amortization of intangibles',
      jsonSchemaExamples: [129188000000],
    }),
  ),
  depreciation: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Depreciation', jsonSchemaExamples: [129188000000] }),
  ),
  amortization: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amortization', jsonSchemaExamples: [129188000000] }),
  ),
  depletion: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Depletion', jsonSchemaExamples: [129188000000] }),
  ),
  depreciation_and_amortization_in_income_statement: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Depreciation and amortization in income statement',
      jsonSchemaExamples: [129188000000],
    }),
  ),
}).annotate({ description: 'Depreciation and amortization information' })

export type IncomeStatementItemDepreciationAndAmortizationSchema = Schema.Schema.Type<
  typeof IncomeStatementItemDepreciationAndAmortizationSchema
>

export const IncomeStatementItemEbitdaSchema = Schema.Struct({
  ebitda_value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'EBITDA value', jsonSchemaExamples: [129188000000] }),
  ),
  normalized_ebitda_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Normalized EBITDA value',
      jsonSchemaExamples: [129188000000],
    }),
  ),
  ebit_value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'EBIT value', jsonSchemaExamples: [117669000000] }),
  ),
}).annotate({ description: 'EBITDA information' })

export type IncomeStatementItemEbitdaSchema = Schema.Schema.Type<
  typeof IncomeStatementItemEbitdaSchema
>

export const IncomeStatementItemDividendsAndSharesSchema = Schema.Struct({
  dividend_per_share: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Dividend per share',
      jsonSchemaExamples: [15812547000],
    }),
  ),
  diluted_average_shares: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Diluted average shares',
      jsonSchemaExamples: [15812547000],
    }),
  ),
  basic_average_shares: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Basic average shares',
      jsonSchemaExamples: [15744231000],
    }),
  ),
  preferred_stock_dividends: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Preferred stock dividends',
      jsonSchemaExamples: [15744231000],
    }),
  ),
  other_under_preferred_stock_dividend: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Other under preferred stock dividend',
      jsonSchemaExamples: [15744231000],
    }),
  ),
}).annotate({ description: 'Dividends and shares information' })

export type IncomeStatementItemDividendsAndSharesSchema = Schema.Schema.Type<
  typeof IncomeStatementItemDividendsAndSharesSchema
>

export const IncomeStatementItemUnusualItemsSchema = Schema.Struct({
  total_unusual_items: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total unusual items',
      jsonSchemaExamples: [11519000000],
    }),
  ),
  total_unusual_items_excluding_goodwill: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total unusual items excluding goodwill',
      jsonSchemaExamples: [11519000000],
    }),
  ),
}).annotate({ description: 'Unusual items information' })

export type IncomeStatementItemUnusualItemsSchema = Schema.Schema.Type<
  typeof IncomeStatementItemUnusualItemsSchema
>

export const IncomeStatementItemDepreciationSchema = Schema.Struct({
  reconciled_depreciation: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Reconciled depreciation',
      jsonSchemaExamples: [11519000000],
    }),
  ),
}).annotate({ description: 'Depreciation information' })

export type IncomeStatementItemDepreciationSchema = Schema.Schema.Type<
  typeof IncomeStatementItemDepreciationSchema
>

export const IncomeStatementItemPretaxIncomeSchema = Schema.Struct({
  pretax_income_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Pretax income value',
      jsonSchemaExamples: [113736000000],
    }),
  ),
}).annotate({ description: 'Pretax income information' })

export type IncomeStatementItemPretaxIncomeSchema = Schema.Schema.Type<
  typeof IncomeStatementItemPretaxIncomeSchema
>

export const IncomeStatementItemSpecialIncomeChargesSchema = Schema.Struct({
  special_income_charges_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Special income charges value',
      jsonSchemaExamples: [113736000000],
    }),
  ),
}).annotate({ description: 'Special income charges information' })

export type IncomeStatementItemSpecialIncomeChargesSchema = Schema.Schema.Type<
  typeof IncomeStatementItemSpecialIncomeChargesSchema
>

export const IncomeStatementItemSchema = Schema.Struct({
  fiscal_date: Schema.String.annotate({
    description: 'Date of fiscal period ending',
    jsonSchemaExamples: ['2023-09-30'],
  }),
  year: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Fiscal year', jsonSchemaExamples: [2022] }),
  revenue: Schema.optionalKey(IncomeStatementItemRevenueSchema),
  gross_profit: Schema.optionalKey(IncomeStatementItemGrossProfitSchema),
  operating_income: Schema.optionalKey(IncomeStatementItemOperatingIncomeSchema),
  net_income: Schema.optionalKey(IncomeStatementItemNetIncomeSchema),
  earnings_per_share: Schema.optionalKey(IncomeStatementItemEarningsPerShareSchema),
  expenses: Schema.optionalKey(IncomeStatementItemExpensesSchema),
  interest_income_and_expense: Schema.optionalKey(
    IncomeStatementItemInterestIncomeAndExpenseSchema,
  ),
  other_income_and_expenses: Schema.optionalKey(IncomeStatementItemOtherIncomeAndExpensesSchema),
  taxes: Schema.optionalKey(IncomeStatementItemTaxesSchema),
  depreciation_and_amortization: Schema.optionalKey(
    IncomeStatementItemDepreciationAndAmortizationSchema,
  ),
  ebitda: Schema.optionalKey(IncomeStatementItemEbitdaSchema),
  dividends_and_shares: Schema.optionalKey(IncomeStatementItemDividendsAndSharesSchema),
  unusual_items: Schema.optionalKey(IncomeStatementItemUnusualItemsSchema),
  depreciation: Schema.optionalKey(IncomeStatementItemDepreciationSchema),
  pretax_income: Schema.optionalKey(IncomeStatementItemPretaxIncomeSchema),
  special_income_charges: Schema.optionalKey(IncomeStatementItemSpecialIncomeChargesSchema),
}).annotate({ description: 'IncomeStatementItem represents a single income statement record' })

export type IncomeStatementItemSchema = Schema.Schema.Type<typeof IncomeStatementItemSchema>

export const IndexSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  currency: Schema.optionalKey(Schema.String),
  exchange: Schema.optionalKey(Schema.String),
  mic_code: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  symbol: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Indices info' })

export type IndexSchema = Schema.Schema.Type<typeof IndexSchema>

export const InstitutionalHolderItemSchema = Schema.Struct({
  entity_name: Schema.String.annotate({
    description: 'Refers to the legal name of the institution',
    jsonSchemaExamples: ['Vanguard Group Inc'],
  }),
  date_reported: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Refers to date reported',
      jsonSchemaExamples: ['2025-09-30'],
    }),
  ),
  shares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to the number of shares owned',
        jsonSchemaExamples: [1399427162],
      }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Total value of shares owned, calculated by multiplying `shares` by the current price',
        jsonSchemaExamples: [388536977757],
      }),
  ),
  percent_held: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents the percentage of shares outstanding that are owned by the financial institution',
      jsonSchemaExamples: [0.0947],
    }),
  ),
})

export type InstitutionalHolderItemSchema = Schema.Schema.Type<typeof InstitutionalHolderItemSchema>

export const LastChangeResponseItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker of the company',
    jsonSchemaExamples: ['AAPL'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market Identifier Code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  last_change: Schema.String.annotate({
    description: 'The date and time of last changes, in `2006-01-02 15:04:05` format',
    jsonSchemaExamples: ['2023-10-14 12:22:48'],
  }),
})

export type LastChangeResponseItemSchema = Schema.Schema.Type<typeof LastChangeResponseItemSchema>

export const MarketMoversResponseValueSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'The exchange symbol ticker',
    jsonSchemaExamples: ['BSET'],
  }),
  name: Schema.String.annotate({
    description: 'The official name of the instrument',
    jsonSchemaExamples: ['Bassett Furniture Industries Inc'],
  }),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Exchange where instrument is traded',
      jsonSchemaExamples: ['NASDAQ'],
    }),
  ),
  mic_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      jsonSchemaExamples: ['XNAS'],
    }),
  ),
  datetime: Schema.String.annotate({
    description: 'The last updated datetime timestamp',
    jsonSchemaExamples: ['2023-10-01 12:00:00Z'],
  }),
  last: Schema.Number.annotate({
    description: 'The latest available price for the symbol today',
    jsonSchemaExamples: [17.25],
  }),
  high: Schema.Number.annotate({
    description: 'The highest price for the symbol today',
    jsonSchemaExamples: [18],
  }),
  low: Schema.Number.annotate({
    description: 'The lowest price for the symbol today',
    jsonSchemaExamples: [16.5],
  }),
  volume: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The trading volume of the symbol today',
      jsonSchemaExamples: [108297],
    }),
  change: Schema.Number.annotate({
    description: 'The value of the change since the previous day',
    jsonSchemaExamples: [3.31],
  }),
  percent_change: Schema.Number.annotate({
    description: 'The percentage change since the previous day',
    jsonSchemaExamples: [23.74462],
  }),
})

export type MarketMoversResponseValueSchema = Schema.Schema.Type<
  typeof MarketMoversResponseValueSchema
>

export const MarketMoversResponseBodySchema = Schema.Struct({
  values: Schema.Array(MarketMoversResponseValueSchema).annotate({
    description: 'Market movers list',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type MarketMoversResponseBodySchema = Schema.Schema.Type<
  typeof MarketMoversResponseBodySchema
>

export const MarketStateResponseItemSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The full name of exchange',
    jsonSchemaExamples: ['NYSE'],
  }),
  code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNYS'],
  }),
  country: Schema.String.annotate({
    description: 'Country where the exchange is located',
    jsonSchemaExamples: ['United States'],
  }),
  is_market_open: Schema.Boolean.annotate({
    description: 'Indicates if the market is currently open',
    jsonSchemaExamples: [true],
  }),
  time_after_open: Schema.String.annotate({
    description:
      'Time after market opening in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
    jsonSchemaExamples: ['02:39:03'],
  }),
  time_to_open: Schema.String.annotate({
    description:
      'Time to market opening in <code>HH:MM:SS</code> format; if currently open - returns <code>00:00:00</code>',
    jsonSchemaExamples: ['00:00:00'],
  }),
  time_to_close: Schema.String.annotate({
    description:
      'Time to market closing in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
    jsonSchemaExamples: ['05:20:57'],
  }),
})

export type MarketStateResponseItemSchema = Schema.Schema.Type<typeof MarketStateResponseItemSchema>

export const MoneyMarketFundsListResponseListItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Fund symbol (ISIN or ticker)',
    jsonSchemaExamples: ['IE00BK8M8M59'],
  }),
  name: Schema.String.annotate({
    description: 'Fund name',
    jsonSchemaExamples: ['BlackRock ICS Sterling Liquid Environmentally Aware Fund'],
  }),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Currency in which the fund is denominated',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  share_class: Schema.optionalKey(
    Schema.String.annotate({ description: 'Share class', jsonSchemaExamples: ['Premier Dis'] }),
  ),
  fund_family: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Investment company family that manages the fund',
      jsonSchemaExamples: ['BlackRock ICS'],
    }),
  ),
  fund_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of fund',
      jsonSchemaExamples: ['Short-Term Variable NAV'],
    }),
  ),
  regulatory_structure: Schema.optionalKey(
    Schema.String.annotate({ description: 'Regulatory structure', jsonSchemaExamples: ['UCITS'] }),
  ),
  domicile: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country of fund domicile (ISO 3166-1 alpha-2 code)',
      jsonSchemaExamples: ['IE'],
    }),
  ),
  issuing_company: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Company that issues the fund',
      jsonSchemaExamples: ['BlackRock Asset Management Ireland Limited'],
    }),
  ),
})

export type MoneyMarketFundsListResponseListItemSchema = Schema.Schema.Type<
  typeof MoneyMarketFundsListResponseListItemSchema
>

export const MoneyMarketFundsWorldResponseItemSummarySchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fund symbol (ISIN or ticker)',
      jsonSchemaExamples: ['0P0001JPU9'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fund name',
      jsonSchemaExamples: [
        'BlackRock Institutional Cash Series Euro Ultra Short Bond Fund J (Acc) Shares',
      ],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Currency in which the fund is denominated',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  share_class: Schema.optionalKey(
    Schema.String.annotate({ description: 'Share class', jsonSchemaExamples: ['Class J Acc'] }),
  ),
  fund_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of fund',
      jsonSchemaExamples: ['Standard Variable NAV'],
    }),
  ),
  total_fund_size_millions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total fund size in millions',
      jsonSchemaExamples: [6698.38961],
    }),
  ),
  daily_factor: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Daily distribution factor', jsonSchemaExamples: [0] }),
  ),
  daily_liquidity_pct_nav: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Daily liquid assets as a percentage of NAV',
      jsonSchemaExamples: [14.79],
    }),
  ),
  weekly_liquidity_pct_nav: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Weekly liquid assets as a percentage of NAV',
      jsonSchemaExamples: [21.27],
    }),
  ),
  wam_days: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Weighted average maturity in days', jsonSchemaExamples: [75] }),
  ),
  wal_days: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Weighted average life in days', jsonSchemaExamples: [233] }),
  ),
  daily_netflows: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Daily net flows', jsonSchemaExamples: [-1589284.92] }),
  ),
  as_of_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the snapshot data is as of',
      jsonSchemaExamples: ['2026-05-26'],
    }),
  ),
  fund_overview: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fund overview text',
      jsonSchemaExamples: [
        'The Fund aims to generate income and a reasonable degree of liquidity consistent with low volatility of capital through a portfolio of high credit quality fixed income securities and money market instruments. The investment manager takes into account environmental, social and governance criteria when selecting investments.',
      ],
    }),
  ),
  nav: Schema.optionalKey(Schema.Number.annotate({ description: 'Net asset value' })),
  yield_1m: Schema.optionalKey(
    Schema.Number.annotate({ description: '1-month yield', jsonSchemaExamples: [0.0023] }),
  ),
  yield_3m: Schema.optionalKey(
    Schema.Number.annotate({ description: '3-month yield', jsonSchemaExamples: [0.0062] }),
  ),
  yield_6m: Schema.optionalKey(
    Schema.Number.annotate({ description: '6-month yield', jsonSchemaExamples: [0.0114] }),
  ),
  yield_1y: Schema.optionalKey(
    Schema.Number.annotate({ description: '1-year yield', jsonSchemaExamples: [0.0226] }),
  ),
}).annotate({ description: 'Fund identity and screener metrics' })

export type MoneyMarketFundsWorldResponseItemSummarySchema = Schema.Schema.Type<
  typeof MoneyMarketFundsWorldResponseItemSummarySchema
>

export const MoneyMarketFundsWorldResponseItemSchema = Schema.Struct({
  summary: MoneyMarketFundsWorldResponseItemSummarySchema,
  key_facts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description: 'Key facts about the fund. Contents vary by fund and source document.',
      jsonSchemaExamples: [
        {
          '1_day_yield': 0.026,
          bloomberg_ticker: 'CP4',
          comparator_benchmark_1: '3 month ESTR Compounded in Arrears (EUR)',
          daily_distribution_factor: 0,
          dealing_frequency: 'Daily, forward pricing basis',
          dealing_settlement: 'Trade Date + 1 day',
          domicile: 'IE',
          fiscal_year_end: '30-Sept',
          fitch_rating: 'NR',
          fund_inception: '30-Sept-2006',
          fund_type: 'Standard Variable NAV',
          issuing_company: 'BlackRock Asset Management Ireland Limited',
          management_fee: 0.0006,
          minimum_initial_investment: 750000000,
          moodys_fund_rating: '-',
          net_assets_of_fund: 6557245391.01,
          ongoing_charge: 0.0006,
          performance_start_date: '2020-04-17',
          regulatory_structure: 'UCITS',
          sdr_classification: 'ESG Overseas',
          sedol: 'BL0BM03',
          sfdr_classification: 'Article 8',
          sp_fund_rating: 'AAf',
          trading_deadline: '2:00 PM (IST)',
          weighted_average_life: 260,
          weighted_average_maturity: 100,
        },
      ],
    }),
  ),
  risk_indicator: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description: 'Risk indicator details. Contents vary by fund and source document.',
      jsonSchemaExamples: [{ label: 'Lower Risk', scale_max: 7, value: 1 }],
    }),
  ),
  key_risks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Key risks of the fund. Contents vary by fund and source document.',
      jsonSchemaExamples: [
        [
          'Money Market Fund Structure Risk',
          'Interest Rate Risk',
          'Credit Risk',
          'ESG Risk',
          'Counterparty Risk',
          'Capital at Risk',
        ],
      ],
    }),
  ),
})

export type MoneyMarketFundsWorldResponseItemSchema = Schema.Schema.Type<
  typeof MoneyMarketFundsWorldResponseItemSchema
>

export const MutualFundsListResponseListItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Fund symbol ticker',
    jsonSchemaExamples: ['0P0001LCQ3'],
  }),
  name: Schema.String.annotate({
    description: 'Fund name',
    jsonSchemaExamples: ['JNL Small Cap Index Fund (I)'],
  }),
  country: Schema.String.annotate({
    description: 'Country of fund incorporation',
    jsonSchemaExamples: ['United States'],
  }),
  fund_family: Schema.String.annotate({
    description: 'Investment company that manages the fund',
    jsonSchemaExamples: ['Jackson National'],
  }),
  fund_type: Schema.String.annotate({
    description: 'Type of fund',
    jsonSchemaExamples: ['Small Blend'],
  }),
  performance_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Performance rating from `0` to `5`', jsonSchemaExamples: [2] }),
  ),
  risk_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Risk rating from `0` to `5`', jsonSchemaExamples: [4] }),
  ),
  currency: Schema.String.annotate({
    description: 'Currency code in which the fund is denominated',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange name where the fund is listed',
    jsonSchemaExamples: ['OTC'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['OTCM'],
  }),
})

export type MutualFundsListResponseListItemSchema = Schema.Schema.Type<
  typeof MutualFundsListResponseListItemSchema
>

export const OptionSideSchema = Schema.Struct({
  ask: Schema.optionalKey(Schema.Number),
  bid: Schema.optionalKey(Schema.Number),
  change: Schema.optionalKey(Schema.Number),
  contract_name: Schema.optionalKey(Schema.String),
  implied_volatility: Schema.optionalKey(Schema.Number),
  in_the_money: Schema.optionalKey(Schema.Boolean),
  last_price: Schema.optionalKey(Schema.Number),
  last_trade_date: Schema.optionalKey(Schema.String),
  open_interest: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  option_id: Schema.optionalKey(Schema.String),
  percent_change: Schema.optionalKey(Schema.Number),
  strike: Schema.optionalKey(Schema.Number),
  volume: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionSideSchema = Schema.Schema.Type<typeof OptionSideSchema>

export const PressReleaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Press release unique identifier',
    jsonSchemaExamples: ['20251201SF35699'],
  }),
  datetime: Schema.String.annotate({
    description: 'Press release date in ISO 8601 format',
    jsonSchemaExamples: ['2021-11-12T11:21:00+01:00'],
  }),
  title: Schema.String.annotate({
    description: 'Press release title',
    jsonSchemaExamples: [
      'NVIDIA and Synopsys Announce Strategic Partnership to Revolutionize Engineering and Design',
    ],
  }),
  body: Schema.String.annotate({
    description: 'Press release body in html format',
    jsonSchemaExamples: [
      '&lt;b&gt;Key Highlights&lt;/b&gt;&lt;ul&gt;&lt;li&gt;Multi-year collaboration spans NVIDIA CUDA accelerated computing, agentic and physical AI, and Omniverse digital twins to achieve simulation speed and scale previously unattainable through traditional CPU computing – opening new market opportunities across engineering.&lt;/li&gt;&lt;li&gt;To further adoption of GPU-accelerated engineering solutions, the companies will collaborate in engineering and marketing activities.&lt;/li&gt;&lt;li&gt;NVIDIA invested $2 billion in Synopsys common stock.&lt;/li&gt;&lt;/ul&gt;...',
    ],
  }),
  style: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom style applied to the release',
      jsonSchemaExamples: ['/* Style Definitions */ ...'],
    }),
  ),
  language: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Press release language codes',
      jsonSchemaExamples: [['en', 'en-US']],
    }),
  ),
})

export type PressReleaseSchema = Schema.Schema.Type<typeof PressReleaseSchema>

export const PressReleasePaginationSchema = Schema.Struct({
  current_page: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Current page number', jsonSchemaExamples: [1] }),
  per_page: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of press releases per page', jsonSchemaExamples: [10] }),
}).annotate({
  description:
    'PressReleasePagination describes the page a press releases response was taken from. It is both the\nupstream wire shape and the documented response block, so the two cannot drift apart.',
})

export type PressReleasePaginationSchema = Schema.Schema.Type<typeof PressReleasePaginationSchema>

export const GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema =
  Schema.Struct({
    sector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Sector category of a fund exposure',
        jsonSchemaExamples: ['Industrials'],
      }),
    ),
    weight: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Weight of a fund exposure in a sector',
        jsonSchemaExamples: [0.1742],
      }),
    ),
  })

export type GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema =
  Schema.Struct({
    cash: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Percentage of overall portfolio composition in cash',
        jsonSchemaExamples: [0.0043],
      }),
    ),
    stocks: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Percentage of overall portfolio composition in stocks',
        jsonSchemaExamples: [0.9956],
      }),
    ),
    preferred_stocks: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Percentage of overall portfolio composition in preferred stocks',
        jsonSchemaExamples: [0],
      }),
    ),
    convertables: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Percentage of overall portfolio composition in convertable securities',
        jsonSchemaExamples: [0],
      }),
    ),
    bonds: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Percentage of overall portfolio composition in bond',
        jsonSchemaExamples: [0],
      }),
    ),
    others: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Percentage of overall portfolio composition in other forms of holding',
        jsonSchemaExamples: [0],
      }),
    ),
  }).annotate({
    description:
      'Asset allocation of the fund by different asset classes and their respective weights',
  })

export type GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema =
  Schema.Struct({
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Symbol ticker of a holding instrument',
        jsonSchemaExamples: ['BBWI'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of a holding instrument',
        jsonSchemaExamples: ['Bath & Body Works Inc'],
      }),
    ),
    exchange: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Exchange where instrument is traded',
        jsonSchemaExamples: ['NASDAQ'],
      }),
    ),
    mic_code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Market Identifier Code (MIC) under ISO 10383 standard',
        jsonSchemaExamples: ['XNAS'],
      }),
    ),
    weight: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Weight of a holding instrument in overall portfolio composition',
        jsonSchemaExamples: [0.00624],
      }),
    ),
  })

export type GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema =
  Schema.Struct({
    fund: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Average maturity of bond holding of a fund' }),
    ),
    category: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Average maturity of bond holding of funds in the same category',
        jsonSchemaExamples: [1.97],
      }),
    ),
  }).annotate({ description: 'Average maturity of bond holdings for the fund and its category' })

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema =
  Schema.Struct({
    fund: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Average duration of bond holding of a fund' }),
    ),
    category: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Average duration of bond holding of funds in the same category',
        jsonSchemaExamples: [1.64],
      }),
    ),
  }).annotate({ description: 'Average duration of bond holdings for the fund and its category' })

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema =
  Schema.Struct({
    grade: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Rating of bond holding of a fund from AAA to below B',
        jsonSchemaExamples: ['U.S. Government'],
      }),
    ),
    weight: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Weight of bond holding in fund portfolio',
        jsonSchemaExamples: [0],
      }),
    ),
  })

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema = Schema.Struct(
  {
    average_maturity: Schema.optionalKey(
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema,
    ),
    average_duration: Schema.optionalKey(
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema,
    ),
    credit_quality: Schema.optionalKey(
      Schema.Array(
        GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema,
      ).annotate({
        description:
          'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
      }),
    ),
  },
).annotate({
  description: 'Breakdown of the fund’s bond holdings by maturity, duration, and credit quality',
})

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema =
  Schema.Schema.Type<typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema>

export const ResponseMutualFundWorldCompositionSchema = Schema.Struct({
  major_market_sectors: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema,
    ).annotate({
      description:
        'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
    }),
  ),
  asset_allocation: Schema.optionalKey(
    GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
  ),
  top_holdings: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema,
    ).annotate({
      description:
        'Top holdings of the fund with their respective weights in the overall portfolio composition',
    }),
  ),
  bond_breakdown: Schema.optionalKey(
    GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
  ),
}).annotate({ description: 'Mutual fund composition' })

export type ResponseMutualFundWorldCompositionSchema = Schema.Schema.Type<
  typeof ResponseMutualFundWorldCompositionSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema =
  Schema.Struct({
    period: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Period of trailing returns',
        jsonSchemaExamples: ['ytd'],
      }),
    ),
    share_class_return: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Fund returns (%) generated over a given period',
        jsonSchemaExamples: [-0.02986],
      }),
    ),
    category_return: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Same category average returns (%) generated over a given period',
        jsonSchemaExamples: [0.2019],
      }),
    ),
    rank_in_category: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Rank of a fund in category by total returns',
          jsonSchemaExamples: [76],
        }),
    ),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema =
  Schema.Struct({
    year: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Year of total returns', jsonSchemaExamples: [2024] }),
    ),
    share_class_return: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Fund total returns (%) generated over a given year',
        jsonSchemaExamples: [0.08546],
      }),
    ),
    category_return: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Same category average total returns (%) generated over a given year',
        jsonSchemaExamples: [0.1119],
      }),
    ),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema =
  Schema.Struct({
    year: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Year of a fund quarter return', jsonSchemaExamples: [2024] }),
    ),
    q1: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total return (%) of a fund in the first quarter',
        jsonSchemaExamples: [0.02358],
      }),
    ),
    q2: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total return (%) of a fund in the second quarter',
        jsonSchemaExamples: [-0.03071],
      }),
    ),
    q3: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total return (%) of a fund in the third quarter',
        jsonSchemaExamples: [0.10099],
      }),
    ),
    q4: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total return (%) of a fund in the fourth quarter',
        jsonSchemaExamples: [-0.00629],
      }),
    ),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema =
  Schema.Struct({
    period: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Period of a load adjusted return',
        jsonSchemaExamples: ['1_year'],
      }),
    ),
    return: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Actual return (%) an investor sees after accounting for fees and sales charges are deducted from a mutual fund's performance",
        jsonSchemaExamples: [0.06139],
      }),
    ),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema
  >

export const ResponseMutualFundWorldPerformanceSchema = Schema.Struct({
  trailing_returns: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema,
    ).annotate({ description: 'Trailing returns of the fund' }),
  ),
  annual_total_returns: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema,
    ).annotate({ description: 'Annual total returns of the fund' }),
  ),
  quarterly_total_returns: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema,
    ).annotate({ description: 'Quarterly total returns of the fund' }),
  ),
  load_adjusted_return: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema,
    ).annotate({ description: 'Load adjusted return of the fund' }),
  ),
}).annotate({ description: 'Detailed performance of a mutual fund' })

export type ResponseMutualFundWorldPerformanceSchema = Schema.Schema.Type<
  typeof ResponseMutualFundWorldPerformanceSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema = Schema.Struct({
  expense_ratio_gross: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cost of investing in a mutual fund',
      jsonSchemaExamples: [0.0022],
    }),
  ),
  expense_ratio_net: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
      jsonSchemaExamples: [0.001],
    }),
  ),
}).annotate({
  description:
    'Costs associated with investing in the mutual fund, including gross and net expense ratios',
})

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema = Schema.Struct({
  initial_investment: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Investment minimum', jsonSchemaExamples: [0] }),
  ),
  additional_investment: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Minimum amount of additional investment',
        jsonSchemaExamples: [0],
      }),
  ),
  initial_ira_investment: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Investment minimum for IRA' }),
  ),
  additional_ira_investment: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Minimum amount of additional investment for IRA' }),
  ),
}).annotate({
  description:
    'Minimum investment amounts required to purchase or add to the mutual fund, including IRA minimums',
})

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema = Schema.Struct({
  nav: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net Asset Value: fund value minus liabilities',
      jsonSchemaExamples: [10.09],
    }),
  ),
  '12_month_low': Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Lowest price of the fund over the last year',
      jsonSchemaExamples: [9.630000114441],
    }),
  ),
  '12_month_high': Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Highest price of the fund over the last year',
      jsonSchemaExamples: [12.10000038147],
    }),
  ),
  last_month: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund price at the end of the last month',
      jsonSchemaExamples: [11.050000190735],
    }),
  ),
}).annotate({ description: 'Pricing information for the mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema
>

export const ResponseMutualFundWorldPurchaseInfoSchema = Schema.Struct({
  expenses: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema),
  minimums: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema),
  pricing: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema),
  brokerages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of brokerages where mutual fund can be purchased',
      jsonSchemaExamples: [[]],
    }),
  ),
}).annotate({ description: 'Purchase information for the mutual fund' })

export type ResponseMutualFundWorldPurchaseInfoSchema = Schema.Schema.Type<
  typeof ResponseMutualFundWorldPurchaseInfoSchema
>

export const ResponseMutualFundWorldRatingsSchema = Schema.Struct({
  performance_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Performance rating from 0 to 5', jsonSchemaExamples: [2] }),
  ),
  risk_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Risk rating from 0 to 5', jsonSchemaExamples: [4] }),
  ),
  return_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Return rating from 0 to 5', jsonSchemaExamples: [0] }),
  ),
}).annotate({ description: 'Ratings of a mutual fund' })

export type ResponseMutualFundWorldRatingsSchema = Schema.Schema.Type<
  typeof ResponseMutualFundWorldRatingsSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema =
  Schema.Struct({
    period: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Period of a measure',
        jsonSchemaExamples: ['3_year'],
      }),
    ),
    alpha: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Alpha score of a fund', jsonSchemaExamples: [-9.12] }),
    ),
    alpha_category: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Average alpha score of a fund's category",
        jsonSchemaExamples: [-0.0939],
      }),
    ),
    beta: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Beta score of a fund', jsonSchemaExamples: [1] }),
    ),
    beta_category: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Average beta score of a fund's category",
        jsonSchemaExamples: [0.0126],
      }),
    ),
    mean_annual_return: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Mean annual return of a fund',
        jsonSchemaExamples: [0.45],
      }),
    ),
    mean_annual_return_category: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Average mean annual return of a fund's category",
        jsonSchemaExamples: [0.0117],
      }),
    ),
    r_squared: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'R-squared metric of a fund',
        jsonSchemaExamples: [69],
      }),
    ),
    r_squared_category: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Average r-squared metric of a fund's category",
        jsonSchemaExamples: [0.8309],
      }),
    ),
    std: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Standard deviation of a fund',
        jsonSchemaExamples: [23.15],
      }),
    ),
    std_category: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Average standard deviation of a fund's category",
        jsonSchemaExamples: [0.2554],
      }),
    ),
    sharpe_ratio: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Sharpe ratio of a fund', jsonSchemaExamples: [0.04] }),
    ),
    sharpe_ratio_category: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Average sharpe ratio of a fund's category",
        jsonSchemaExamples: [0.005],
      }),
    ),
    treynor_ratio: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Treynor ratio of a fund',
        jsonSchemaExamples: [-1.41],
      }),
    ),
    treynor_ratio_category: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Average treynor ratio of a fund's category",
        jsonSchemaExamples: [0.0806],
      }),
    ),
  })

export type GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema = Schema.Struct({
  price_to_earnings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund price to earnings metric',
      jsonSchemaExamples: [0.05695],
    }),
  ),
  price_to_earnings_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average price to earnings metric of funds in the same category',
      jsonSchemaExamples: [20.63],
    }),
  ),
  price_to_book: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund price to book metric',
      jsonSchemaExamples: [0.55626],
    }),
  ),
  price_to_book_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average price to book metric of funds in the same category',
      jsonSchemaExamples: [2.87],
    }),
  ),
  price_to_sales: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund price to sales metric',
      jsonSchemaExamples: [0.97803],
    }),
  ),
  price_to_sales_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average price to sales metric of funds in the same category',
      jsonSchemaExamples: [1.34],
    }),
  ),
  price_to_cashflow: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund price to cashflow metric',
      jsonSchemaExamples: [0.10564],
    }),
  ),
  price_to_cashflow_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average price to cashflow metric of funds in the same category',
      jsonSchemaExamples: [11.81],
    }),
  ),
  median_market_capitalization: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Median market capitalization of a fund',
        jsonSchemaExamples: [2965],
      }),
  ),
  median_market_capitalization_category: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Median market capitalization of funds in the same category',
        jsonSchemaExamples: [4925],
      }),
  ),
  '3_year_earnings_growth': Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Earnings growth over the last three years',
      jsonSchemaExamples: [16.32],
    }),
  ),
  '3_year_earnings_growths_category': Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Earnings growth over the last three years of funds in the same category',
      jsonSchemaExamples: [10.55],
    }),
  ),
}).annotate({ description: 'Valuation ratios and metrics of the fund and its category' })

export type GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema
>

export const ResponseMutualFundWorldRiskSchema = Schema.Struct({
  volatility_measures: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema,
    ).annotate({ description: 'Volatility statistics of the fund' }),
  ),
  valuation_metrics: Schema.optionalKey(
    GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
  ),
}).annotate({
  description: 'Risk and volatility statistics of the fund and its category over different periods',
})

export type ResponseMutualFundWorldRiskSchema = Schema.Schema.Type<
  typeof ResponseMutualFundWorldRiskSchema
>

export const GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Manager name', jsonSchemaExamples: ['John Doe'] }),
  ),
  tenure_since: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Manager tenuring date',
      jsonSchemaExamples: ['2018-01-01'],
    }),
  ),
})

export type GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema
>

export const ResponseMutualFundWorldSummarySchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'All available fund types segmented by country',
      jsonSchemaExamples: ['0P0001LCQ3'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fund name',
      jsonSchemaExamples: ['JNL Small Cap Index Fund (I)'],
    }),
  ),
  fund_family: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Investment company that manages the fund',
      jsonSchemaExamples: ['Jackson National'],
    }),
  ),
  fund_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the fund',
      jsonSchemaExamples: ['Small Blend'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency of fund price', jsonSchemaExamples: ['USD'] }),
  ),
  share_class_inception_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from which the fund started operations and the returns are calculated',
      jsonSchemaExamples: ['2021-04-26'],
    }),
  ),
  ytd_return: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of profit of the fund since the first trading day of the current calendar year',
      jsonSchemaExamples: [-0.02986],
    }),
  ),
  expense_ratio_net: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
      jsonSchemaExamples: [0.001],
    }),
  ),
  yield: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Income returned to its investors through interest and dividends generated by the fund's investments",
      jsonSchemaExamples: [0],
    }),
  ),
  nav: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net Asset Value: fund value minus liabilities',
      jsonSchemaExamples: [10.09],
    }),
  ),
  min_investment: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Investment minimum', jsonSchemaExamples: [0] }),
  ),
  turnover_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage rate at which mutual fund replaces its holdings on investment every year',
      jsonSchemaExamples: [0.32],
    }),
  ),
  net_assets: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Total assets of a fund minus its total liabilities',
        jsonSchemaExamples: [2400762112],
      }),
  ),
  overview: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the fund',
      jsonSchemaExamples: [
        'The fund invests, normally, at least 80% of its assets in the stocks...',
      ],
    }),
  ),
  people: Schema.optionalKey(
    Schema.Array(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema).annotate({
      description: 'Information about the fund’s managers',
    }),
  ),
}).annotate({ description: 'A brief summary of a mutual fund' })

export type ResponseMutualFundWorldSummarySchema = Schema.Schema.Type<
  typeof ResponseMutualFundWorldSummarySchema
>

export const GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema =
  Schema.Struct({
    environmental: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'ESG environmental score',
        jsonSchemaExamples: [3.73],
      }),
    ),
    social: Schema.optionalKey(
      Schema.Number.annotate({ description: 'ESG social score', jsonSchemaExamples: [10.44] }),
    ),
    governance: Schema.optionalKey(
      Schema.Number.annotate({ description: 'ESG governance score', jsonSchemaExamples: [7.86] }),
    ),
  }).annotate({ description: 'Corporate ESG pillars' })

export type GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema =
  Schema.Schema.Type<
    typeof GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema
  >

export const ResponseMutualFundWorldSustainabilitySchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
        jsonSchemaExamples: [22],
      }),
  ),
  corporate_esg_pillars: Schema.optionalKey(
    GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
  ),
  sustainable_investment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
      jsonSchemaExamples: [false],
    }),
  ),
  corporate_aum: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of AUM used to calculate sustainability score',
      jsonSchemaExamples: [0.99486],
    }),
  ),
}).annotate({
  description:
    'Sustainability score and ESG (Environmental, Social, Governance) metrics for the fund',
})

export type ResponseMutualFundWorldSustainabilitySchema = Schema.Schema.Type<
  typeof ResponseMutualFundWorldSustainabilitySchema
>

export const ResponseSanctionItemListSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The sanction list name',
    jsonSchemaExamples: ['SDN List'],
  }),
  published_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sanction published date in the current sanctions list',
      jsonSchemaExamples: ['2024-10-30'],
    }),
  ),
})

export type ResponseSanctionItemListSchema = Schema.Schema.Type<
  typeof ResponseSanctionItemListSchema
>

export const ResponseSanctionItemSchema = Schema.Struct({
  source: Schema.String.annotate({
    description: 'The sanction source',
    jsonSchemaExamples: ['ofac'],
  }),
  program: Schema.String.annotate({
    description: 'The sanction program',
    jsonSchemaExamples: ['RUSSIA-EO14024'],
  }),
  notes: Schema.String.annotate({
    description: 'Notes for the sanction',
    jsonSchemaExamples: ['Block'],
  }),
  lists: Schema.Array(ResponseSanctionItemListSchema).annotate({ description: 'Sanction lists' }),
})

export type ResponseSanctionItemSchema = Schema.Schema.Type<typeof ResponseSanctionItemSchema>

export const ResponseSanctionedEntitiySchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'The instrument symbol ticker',
    jsonSchemaExamples: ['LOKESHMACH'],
  }),
  name: Schema.String.annotate({
    description: 'The instrument name',
    jsonSchemaExamples: ['Lokesh Machines Ltd.'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market Identifier Code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['NSE'],
  }),
  country: Schema.String.annotate({ description: 'Country name', jsonSchemaExamples: ['India'] }),
  sanction: ResponseSanctionItemSchema,
})

export type ResponseSanctionedEntitiySchema = Schema.Schema.Type<
  typeof ResponseSanctionedEntitiySchema
>

export const SplitsCalendarResponseItemSchema = Schema.Struct({
  date: Schema.String.annotate({
    description: 'Stands for the split date',
    jsonSchemaExamples: ['1987-06-16'],
  }),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ticker of the company', jsonSchemaExamples: ['AAPL'] }),
  ),
  mic_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      jsonSchemaExamples: ['XNGS'],
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Exchange name where the company is listed',
      jsonSchemaExamples: ['NASDAQ'],
    }),
  ),
  description: Schema.String.annotate({
    description: 'Specification of the split event',
    jsonSchemaExamples: ['2-for-1 split'],
  }),
  ratio: Schema.Number.annotate({
    description:
      "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
    jsonSchemaExamples: [0.5],
  }),
  from_factor: Schema.Number.annotate({
    description: 'From factor of the split',
    jsonSchemaExamples: [2],
  }),
  to_factor: Schema.Number.annotate({
    description: 'To factor of the split',
    jsonSchemaExamples: [1],
  }),
}).annotate({ description: 'List of stock splits' })

export type SplitsCalendarResponseItemSchema = Schema.Schema.Type<
  typeof SplitsCalendarResponseItemSchema
>

export const StockExchangeSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Stock info' })

export type StockExchangeSchema = Schema.Schema.Type<typeof StockExchangeSchema>

export const StocksResponseItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Instrument symbol (ticker)',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Full name of instrument',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of the instrument according to the ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNGS'],
  }),
  country: Schema.String.annotate({
    description: 'Country where exchange is located',
    jsonSchemaExamples: ['United States'],
  }),
  type: Schema.String.annotate({
    description: 'Common issue type',
    jsonSchemaExamples: ['Common Stock'],
  }),
  figi_code: Schema.String.annotate({
    description: 'Financial instrument global identifier (FIGI)',
    jsonSchemaExamples: ['BBG000B9Y5X2'],
  }),
  cfi_code: Schema.String.annotate({
    description: 'Classification of Financial Instruments (CFI)',
    jsonSchemaExamples: ['ESVUFR'],
  }),
  isin: Schema.String.annotate({
    description:
      'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
    jsonSchemaExamples: ['US0378331005'],
  }),
  cusip: Schema.String.annotate({
    description:
      'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
    jsonSchemaExamples: ['037833100'],
  }),
  access: Schema.optionalKey(EtfResponseItemAccessSchema),
}).annotate({ description: 'StocksResponseItem represents details of a stock instrument' })

export type StocksResponseItemSchema = Schema.Schema.Type<typeof StocksResponseItemSchema>

export const SymbolSearchResponseItemAccessSchema = Schema.Struct({
  global: Schema.String.annotate({
    description: 'Level of access to the symbol',
    jsonSchemaExamples: ['Basic'],
  }),
  plan: Schema.String.annotate({
    description: 'The individual plan name for the symbol',
    jsonSchemaExamples: ['Basic'],
  }),
  plan_business: Schema.String.annotate({
    description: 'The business plan name for the symbol',
    jsonSchemaExamples: ['Basic'],
  }),
}).annotate({
  description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
})

export type SymbolSearchResponseItemAccessSchema = Schema.Schema.Type<
  typeof SymbolSearchResponseItemAccessSchema
>

export const SymbolSearchResponseItemSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker symbol of instrument',
    jsonSchemaExamples: ['AA'],
  }),
  instrument_name: Schema.String.annotate({
    description: 'Name of exchange',
    jsonSchemaExamples: ['Alcoa Corp'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NYSE'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNYS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Time zone where exchange is located',
    jsonSchemaExamples: ['America/New_York'],
  }),
  instrument_type: Schema.String.annotate({
    description: 'Type of instrument',
    jsonSchemaExamples: ['Common Stock'],
  }),
  country: Schema.String.annotate({
    description: 'Country to which stock exchange belongs to',
    jsonSchemaExamples: ['United States'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency in which the instrument is traded',
    jsonSchemaExamples: ['USD'],
  }),
  access: Schema.optionalKey(SymbolSearchResponseItemAccessSchema),
}).annotate({
  description: 'SymbolSearchResponseItem represents details of a symbol search result',
})

export type SymbolSearchResponseItemSchema = Schema.Schema.Type<
  typeof SymbolSearchResponseItemSchema
>

export const TechnicalIndicatorsResponseMacdOutputValueSchema = Schema.Struct({
  default_color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Suggested color for displaying returns hex color code',
      jsonSchemaExamples: ['#FF0000'],
    }),
  ),
  display: Schema.optionalKey(
    Schema.Literals(['line', 'histogram', 'candle', 'points']).annotate({
      description: 'How output value should be rendered',
      jsonSchemaExamples: ['line'],
    }),
  ),
  min_range: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'If output value has minimum bound', jsonSchemaExamples: [0] }),
  ),
  max_range: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'If output value has maximum bound', jsonSchemaExamples: [5] }),
  ),
}).annotate({
  description:
    'Output parameter name. Example values: <code>ad</code>, <code>add</code>, <code>adxr</code>, <code>aroonosc</code>,  <code>macd</code>, <code>macd_signal</code>, <code>macd_hist</code>, etc',
})

export type TechnicalIndicatorsResponseMacdOutputValueSchema = Schema.Schema.Type<
  typeof TechnicalIndicatorsResponseMacdOutputValueSchema
>

export const TechnicalIndicatorsResponseMacdOutputValuesSchema = Schema.Struct({
  parameter_name: Schema.optionalKey(TechnicalIndicatorsResponseMacdOutputValueSchema),
}).annotate({ description: 'An array of output values' })

export type TechnicalIndicatorsResponseMacdOutputValuesSchema = Schema.Schema.Type<
  typeof TechnicalIndicatorsResponseMacdOutputValuesSchema
>

export const TechnicalIndicatorsResponseMacdParameterSchema = Schema.Struct({
  default: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Specifies parameter value set by default',
        jsonSchemaExamples: [12],
      }),
  ),
  max_range: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'If the parameter has upper bound in order to ensure correct calculation',
        jsonSchemaExamples: [1],
      }),
  ),
  min_range: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'If the parameter has lower bound in order to ensure correct calculation',
        jsonSchemaExamples: [1],
      }),
  ),
  range: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of available parameter values',
      jsonSchemaExamples: [['open', 'high', 'low', 'close']],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of parameter might be <code>string</code>, <code>int</code>, <code>float</code> or <code>array</code>',
      jsonSchemaExamples: ['int'],
    }),
  ),
}).annotate({
  description:
    'Input parameter name. Example values: <code>series_type</code>, <code>fast_period</code>, <code>slow_period</code>, <code>time_period</code>, <code>signal_period</code>',
})

export type TechnicalIndicatorsResponseMacdParameterSchema = Schema.Schema.Type<
  typeof TechnicalIndicatorsResponseMacdParameterSchema
>

export const TechnicalIndicatorsResponseMacdParametersSchema = Schema.Struct({
  parameter_name: Schema.optionalKey(TechnicalIndicatorsResponseMacdParameterSchema),
}).annotate({ description: 'An array of input parameters for the indicator' })

export type TechnicalIndicatorsResponseMacdParametersSchema = Schema.Schema.Type<
  typeof TechnicalIndicatorsResponseMacdParametersSchema
>

export const TechnicalIndicatorsResponseMacdTintingSchema = Schema.Struct({
  display: Schema.optionalKey(
    Schema.String.annotate({
      description: 'How the tinting should be rendered',
      jsonSchemaExamples: ['fill'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hex color code for the tinting',
      jsonSchemaExamples: ['#FF0000'],
    }),
  ),
  transparency: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Transparency level, float value from <code>0</code> to <code>1</code>',
      jsonSchemaExamples: [0.5],
    }),
  ),
  lower_bound: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Lower bound of tinting, can be a number or a return parameter name',
      jsonSchemaExamples: ['0'],
    }),
  ),
  upper_bound: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Upper bound of tinting, can be a number or a return parameter name',
      jsonSchemaExamples: ['macd'],
    }),
  ),
}).annotate({ description: 'An array of tinting values used for proper indicator coloring' })

export type TechnicalIndicatorsResponseMacdTintingSchema = Schema.Schema.Type<
  typeof TechnicalIndicatorsResponseMacdTintingSchema
>

export const TimeSeriesCrossItemSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime at local exchange time referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-02-28 14:30:00'],
  }),
  open: Schema.String.annotate({
    description: 'Price at the opening of the current bar',
    jsonSchemaExamples: ['0.0000081115665'],
  }),
  high: Schema.String.annotate({
    description: 'Highest price which occurred during the current bar',
    jsonSchemaExamples: ['0.0000081273069'],
  }),
  low: Schema.String.annotate({
    description: 'Lowest price which occurred during the current bar',
    jsonSchemaExamples: ['0.0000081088287'],
  }),
  close: Schema.String.annotate({
    description: 'Close price at the end of the bar',
    jsonSchemaExamples: ['0.0000081268066'],
  }),
}).annotate({
  description: 'TimeSeriesCrossItem represents a single data point in the time series',
})

export type TimeSeriesCrossItemSchema = Schema.Schema.Type<typeof TimeSeriesCrossItemSchema>

export const TimeSeriesItemSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime at local exchange time referring to when the bar with specified interval was opened.',
    jsonSchemaExamples: ['2021-09-16 15:59:00'],
  }),
  open: Schema.String.annotate({
    description: 'Price at the opening of current bar',
    jsonSchemaExamples: ['148.73500'],
  }),
  high: Schema.String.annotate({
    description: 'Highest price which occurred during the current bar.',
    jsonSchemaExamples: ['148.86000'],
  }),
  low: Schema.String.annotate({
    description: 'Lowest price which occurred during the current bar.',
    jsonSchemaExamples: ['148.73000'],
  }),
  close: Schema.String.annotate({
    description: 'Close price at the end of the bar.',
    jsonSchemaExamples: ['148.85001'],
  }),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Trading volume which occurred during the current bar',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type TimeSeriesItemSchema = Schema.Schema.Type<typeof TimeSeriesItemSchema>

export const GetTimeSeriesAd200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['AD - Chaikin A/D Line'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesAd200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAd200ResponseMetaIndicatorSchema
>

export const TimeSeriesIndicatorMetaSchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ticker symbol of an instrument for which data was requested.',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  interval: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time gap between consecutive data points.',
      jsonSchemaExamples: ['1min'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of a traded instrument.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  exchange_timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timezone of the exchange where the instrument is traded.',
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The exchange name where the instrument is traded.',
      jsonSchemaExamples: ['NASDAQ'],
    }),
  ),
  mic_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
      jsonSchemaExamples: ['XNAS'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The asset class to which the instrument belongs.',
      jsonSchemaExamples: ['Common Stock'],
    }),
  ),
}).annotate({ description: 'Common metadata fields for time series indicator responses' })

export type TimeSeriesIndicatorMetaSchema = Schema.Schema.Type<typeof TimeSeriesIndicatorMetaSchema>

export const GetTimeSeriesAd200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesAd200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesAd200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAd200ResponseMetaSchema
>

export const GetTimeSeriesAd200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ad: Schema.String.annotate({ description: 'AD value', jsonSchemaExamples: ['2262629.83773'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesAd200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAd200ResponseValuesInnerSchema
>

export const GetTimeSeriesAd200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesAd200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesAd200ResponseValuesInnerSchema),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesAd200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAd200ResponseSchema
>

export const GetTimeSeriesAdd200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ADD - Arithmetic Addition'],
  }),
  series_type_1: Schema.String.annotate({
    description: 'Price type used as the first part of technical indicator',
    jsonSchemaExamples: ['open'],
  }),
  series_type_2: Schema.String.annotate({
    description: 'Price type used as the second part of technical indicator',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesAdd200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdd200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdd200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesAdd200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesAdd200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdd200ResponseMetaSchema
>

export const GetTimeSeriesAdd200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  add: Schema.String.annotate({ description: 'Add value', jsonSchemaExamples: ['402.10798'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesAdd200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdd200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdd200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesAdd200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesAdd200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesAdd200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdd200ResponseSchema
>

export const GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ADOSC - Chaikin A/D Oscillator'],
  }),
  fast_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of periods for fast moving average',
      jsonSchemaExamples: [12],
    }),
  slow_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of periods for slow moving average',
      jsonSchemaExamples: [26],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdOsc200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesAdOsc200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdOsc200ResponseMetaSchema
>

export const GetTimeSeriesAdOsc200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  adosc: Schema.String.annotate({
    description: 'Adosc value',
    jsonSchemaExamples: ['-233315.15185'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesAdOsc200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdOsc200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesAdOsc200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesAdOsc200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesAdOsc200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdOsc200ResponseSchema
>

export const GetTimeSeriesAdx200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ADX - Average Directional Index'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [14] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesAdx200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdx200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdx200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesAdx200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesAdx200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdx200ResponseMetaSchema
>

export const GetTimeSeriesAdx200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  adx: Schema.String.annotate({ description: 'ADX value', jsonSchemaExamples: ['49.22897'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesAdx200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdx200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdx200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesAdx200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesAdx200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesAdx200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdx200ResponseSchema
>

export const GetTimeSeriesAdxr200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ADXR - Average Directional Movement Index Rating'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [14] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesAdxr200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdxr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdxr200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesAdxr200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesAdxr200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdxr200ResponseMetaSchema
>

export const GetTimeSeriesAdxr200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  adxr: Schema.String.annotate({ description: 'Adxr value', jsonSchemaExamples: ['37.43665'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesAdxr200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdxr200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdxr200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesAdxr200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesAdxr200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesAdxr200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAdxr200ResponseSchema
>

export const GetAnalystRatingsLight200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Symbol ticker of the instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the instrument',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency in which the instrument is traded',
    jsonSchemaExamples: ['USD'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['America/New_York'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where the instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNGS'],
  }),
  type: Schema.String.annotate({
    description: 'Type of the instrument',
    jsonSchemaExamples: ['Common Stock'],
  }),
}).annotate({ description: 'Meta information about the instrument' })

export type GetAnalystRatingsLight200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetAnalystRatingsLight200ResponseMetaSchema
>

export const GetAnalystRatingsLight200ResponseRatingsInnerSchema = Schema.Struct({
  date: Schema.String.annotate({
    description: 'Date when the rating was released',
    jsonSchemaExamples: ['2022-08-19'],
  }),
  firm: Schema.String.annotate({
    description: 'Firm that issued the ranking',
    jsonSchemaExamples: ['Keybanc'],
  }),
  rating_change: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates` or `Reiterates`',
      jsonSchemaExamples: ['Maintains'],
    }),
  ),
  rating_current: Schema.optionalKey(
    Schema.String.annotate({
      description: "Current firm's ranking of the instrument",
      jsonSchemaExamples: ['Overweight'],
    }),
  ),
  rating_prior: Schema.optionalKey(
    Schema.String.annotate({
      description: "Prior firm's ranking of the instrument",
      jsonSchemaExamples: ['Overweight'],
    }),
  ),
})

export type GetAnalystRatingsLight200ResponseRatingsInnerSchema = Schema.Schema.Type<
  typeof GetAnalystRatingsLight200ResponseRatingsInnerSchema
>

export const GetAnalystRatingsLight200ResponseSchema = Schema.Struct({
  meta: GetAnalystRatingsLight200ResponseMetaSchema,
  ratings: Schema.optionalKey(
    Schema.Array(GetAnalystRatingsLight200ResponseRatingsInnerSchema).annotate({
      description: 'List of analyst ratings',
    }),
  ),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetAnalystRatingsLight200ResponseSchema = Schema.Schema.Type<
  typeof GetAnalystRatingsLight200ResponseSchema
>

export const GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema = Schema.Struct({
  date: Schema.String.annotate({
    description: 'Date when the rating was released',
    jsonSchemaExamples: ['2022-08-19'],
  }),
  firm: Schema.String.annotate({
    description: 'Firm that issued the ranking',
    jsonSchemaExamples: ['Keybanc'],
  }),
  analyst_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of an analyst',
      jsonSchemaExamples: ['Brandon Nispel'],
    }),
  ),
  rating_change: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates`, `Reiterates`, `Assumes`, or `Reinstates`',
      jsonSchemaExamples: ['Maintains'],
    }),
  ),
  rating_current: Schema.optionalKey(
    Schema.String.annotate({
      description: "Current firm's ranking of the instrument",
      jsonSchemaExamples: ['Overweight'],
    }),
  ),
  rating_prior: Schema.optionalKey(
    Schema.String.annotate({
      description: "Prior firm's ranking of the instrument",
      jsonSchemaExamples: ['Overweight'],
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time when the rating was released or updated',
      jsonSchemaExamples: ['08:29:48'],
    }),
  ),
  action_price_target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Action that firm took towards target price',
      jsonSchemaExamples: ['Raises'],
    }),
  ),
  price_target_current: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Current firm's price target for the instrument",
      jsonSchemaExamples: [185.14],
    }),
  ),
  price_target_prior: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Prior firm's price target for the instrument",
      jsonSchemaExamples: [177.01],
    }),
  ),
})

export type GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema = Schema.Schema.Type<
  typeof GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema
>

export const GetAnalystRatingsUsEquities200ResponseSchema = Schema.Struct({
  meta: GetAnalystRatingsLight200ResponseMetaSchema,
  ratings: Schema.optionalKey(
    Schema.Array(GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema).annotate({
      description: 'List of analyst ratings',
    }),
  ),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetAnalystRatingsUsEquities200ResponseSchema = Schema.Schema.Type<
  typeof GetAnalystRatingsUsEquities200ResponseSchema
>

export const GetApiUsage200ResponseSchema = Schema.Struct({
  timestamp: Schema.String.annotate({
    description: 'Current timestamp in UTC timezone',
    jsonSchemaExamples: ['2025-05-07 11:10:12'],
  }),
  current_usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of requests made in last minute', jsonSchemaExamples: [3] }),
  plan_limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Your personal API limit (requests/minute) depending on the plan',
      jsonSchemaExamples: [8],
    }),
  daily_usage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'API credits used today, counted from midnight UTC. Returned only on the Basic plan; paid plans have no daily limit.',
        jsonSchemaExamples: [120],
      }),
  ),
  plan_daily_limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Daily cap of API credits. Returned only on the Basic plan, where it is 800; paid plans have no daily limit.',
        jsonSchemaExamples: [800],
      }),
  ),
  plan_category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Plan category name', jsonSchemaExamples: ['basic'] }),
  ),
})

export type GetApiUsage200ResponseSchema = Schema.Schema.Type<typeof GetApiUsage200ResponseSchema>

export const GetTimeSeriesApo200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['APO - Absolute Price Oscillator'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  fast_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of periods for fast moving average',
      jsonSchemaExamples: [12],
    }),
  slow_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of periods for slow moving average',
      jsonSchemaExamples: [26],
    }),
  ma_type: Schema.String.annotate({
    description: 'Type of moving average used',
    jsonSchemaExamples: ['SMA'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesApo200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesApo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesApo200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesApo200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesApo200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesApo200ResponseMetaSchema
>

export const GetTimeSeriesApo200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  apo: Schema.String.annotate({ description: 'APO value', jsonSchemaExamples: ['-0.54508'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesApo200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesApo200ResponseValuesInnerSchema
>

export const GetTimeSeriesApo200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesApo200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesApo200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesApo200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesApo200ResponseSchema
>

export const GetTimeSeriesAroon200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['AROON - Aroon Indicator'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [14] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesAroon200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAroon200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAroon200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesAroon200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesAroon200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAroon200ResponseMetaSchema
>

export const GetTimeSeriesAroon200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  aroon_down: Schema.String.annotate({
    description: 'Aroon down value',
    jsonSchemaExamples: ['92.85714'],
  }),
  aroon_up: Schema.String.annotate({ description: 'Aroon up value', jsonSchemaExamples: ['0.0'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesAroon200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAroon200ResponseValuesInnerSchema
>

export const GetTimeSeriesAroon200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesAroon200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesAroon200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesAroon200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAroon200ResponseSchema
>

export const GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['AROONOSC - Aroon Oscillator'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [14] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAroonOsc200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesAroonOsc200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAroonOsc200ResponseMetaSchema
>

export const GetTimeSeriesAroonOsc200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  aroonosc: Schema.String.annotate({
    description: 'Aroon oscillator value',
    jsonSchemaExamples: ['-92.85714'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesAroonOsc200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAroonOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesAroonOsc200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesAroonOsc200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesAroonOsc200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesAroonOsc200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAroonOsc200ResponseSchema
>

export const GetTimeSeriesAtr200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ATR - Average True Range'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [14] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesAtr200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAtr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAtr200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesAtr200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesAtr200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAtr200ResponseMetaSchema
>

export const GetTimeSeriesAtr200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  atr: Schema.String.annotate({ description: 'ATR value', jsonSchemaExamples: ['0.19828'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesAtr200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAtr200ResponseValuesInnerSchema
>

export const GetTimeSeriesAtr200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesAtr200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesAtr200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesAtr200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAtr200ResponseSchema
>

export const GetTimeSeriesAvg200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['AVG - Average'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesAvg200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAvg200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAvg200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesAvg200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesAvg200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAvg200ResponseMetaSchema
>

export const GetTimeSeriesAvg200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  avg: Schema.String.annotate({ description: 'Avg value', jsonSchemaExamples: ['201.53871'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesAvg200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAvg200ResponseValuesInnerSchema
>

export const GetTimeSeriesAvg200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesAvg200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesAvg200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesAvg200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAvg200ResponseSchema
>

export const GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['AVGPRICE - Average Price'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAvgPrice200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesAvgPrice200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAvgPrice200ResponseMetaSchema
>

export const GetTimeSeriesAvgPrice200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  avgprice: Schema.String.annotate({
    description: 'Avgprice value',
    jsonSchemaExamples: ['201.02449'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesAvgPrice200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAvgPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesAvgPrice200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesAvgPrice200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesAvgPrice200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesAvgPrice200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesAvgPrice200ResponseSchema
>

export const GetBalanceSheet200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker symbol of instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the company',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of the balance sheet according to the ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Exchange timezone',
    jsonSchemaExamples: ['America/New_York'],
  }),
  period: Schema.String.annotate({
    description: 'Values can be annual or quarterly',
    jsonSchemaExamples: ['Quarterly'],
  }),
}).annotate({ description: 'Metadata about the balance sheet' })

export type GetBalanceSheet200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetBalanceSheet200ResponseMetaSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema = Schema.Struct({
  cash: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cash includes currency, bank accounts, and undeposited checks',
      jsonSchemaExamples: [17305000000],
    }),
  ),
  cash_equivalents: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents cash equivalents that have high credit quality and are highly liquid',
      jsonSchemaExamples: [17635000000],
    }),
  ),
  cash_and_cash_equivalents: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Combined value of cash and cash equivalents when company doesn't report a breakdown",
      jsonSchemaExamples: [34940000000],
    }),
  ),
  other_short_term_investments: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents other short term investments',
      jsonSchemaExamples: [27699000000],
    }),
  ),
  accounts_receivable: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
      jsonSchemaExamples: [26278000000],
    }),
  ),
  other_receivables: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents other receivables',
      jsonSchemaExamples: [25228000000],
    }),
  ),
  inventory: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents the goods available for sale and raw materials used to produce goods available for sale',
      jsonSchemaExamples: [6580000000],
    }),
  ),
  prepaid_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents expense that has already been paid for, but which has not yet been consumed',
      jsonSchemaExamples: [0],
    }),
  ),
  restricted_cash: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents money that is held for a specific purpose and thus not available to the company for immediate or general business use',
      jsonSchemaExamples: [0],
    }),
  ),
  assets_held_for_sale: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents assets which company plans to sell',
      jsonSchemaExamples: [0],
    }),
  ),
  hedging_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents money that is spent on hedging assets',
      jsonSchemaExamples: [0],
    }),
  ),
  other_current_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents other current assets',
      jsonSchemaExamples: [14111000000],
    }),
  ),
  total_current_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'All current assets values in a total',
      jsonSchemaExamples: [134836000000],
    }),
  ),
}).annotate({ description: 'Current assets section' })

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema =
  Schema.Schema.Type<typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema =
  Schema.Struct({
    properties: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Represents property owned', jsonSchemaExamples: [0] }),
    ),
    land_and_improvements: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents land and improvements owned',
        jsonSchemaExamples: [20041000000],
      }),
    ),
    machinery_furniture_equipment: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents office equipment, furniture, and vehicles owned',
        jsonSchemaExamples: [78659000000],
      }),
    ),
    construction_in_progress: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents the cost of construction work, which is not yet completed',
        jsonSchemaExamples: [0],
      }),
    ),
    leases: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents operating and financial leases',
        jsonSchemaExamples: [11023000000],
      }),
    ),
    accumulated_depreciation: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents the cumulative depreciation of an asset that has been recorded',
        jsonSchemaExamples: [-70283000000],
      }),
    ),
    goodwill: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Represents the value of a brand name, solid customer base, good customer relations, good employee relations, and proprietary technology',
        jsonSchemaExamples: [0],
      }),
    ),
    investment_properties: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Represents real estate property purchased with the intention of earning a return on the investment',
        jsonSchemaExamples: [0],
      }),
    ),
    financial_assets: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Represents liquid asset that gets its value from a contractual right or ownership claim',
        jsonSchemaExamples: [0],
      }),
    ),
    intangible_assets: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents the patents, trademarks, and other intellectual properties',
        jsonSchemaExamples: [0],
      }),
    ),
    investments_and_advances: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents available for sale financial securities',
        jsonSchemaExamples: [127877000000],
      }),
    ),
    other_non_current_assets: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents other long-term assets',
        jsonSchemaExamples: [48849000000],
      }),
    ),
    total_non_current_assets: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'All long-term assets values in total',
        jsonSchemaExamples: [216166000000],
      }),
    ),
  }).annotate({ description: 'Non-current assets section' })

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema =
  Schema.Schema.Type<typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema = Schema.Struct({
  current_assets: Schema.optionalKey(
    GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema,
  ),
  non_current_assets: Schema.optionalKey(
    GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema,
  ),
  total_assets: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The sum of total_current_assets + total_non_current_assets',
      jsonSchemaExamples: [351002000000],
    }),
  ),
}).annotate({ description: 'Assets section of the balance sheet' })

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema = Schema.Schema.Type<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema =
  Schema.Struct({
    accounts_payable: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
        jsonSchemaExamples: [54763000000],
      }),
    ),
    accrued_expenses: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Represents payments that a company is obligated to pay in the future for which goods and services have already been delivered',
        jsonSchemaExamples: [0],
      }),
    ),
    short_term_debt: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents current debt and capital lease obligations',
        jsonSchemaExamples: [15613000000],
      }),
    ),
    deferred_revenue: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Represents advance payments a company receives for products or services that are to be delivered or performed in the future',
        jsonSchemaExamples: [7612000000],
      }),
    ),
    tax_payable: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents taxes due to the government within one year',
        jsonSchemaExamples: [0],
      }),
    ),
    pensions: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents to pensions to be paid out',
        jsonSchemaExamples: [0],
      }),
    ),
    other_current_liabilities: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents other current liabilities',
        jsonSchemaExamples: [47493000000],
      }),
    ),
    total_current_liabilities: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents total current liabilities',
        jsonSchemaExamples: [125481000000],
      }),
    ),
  }).annotate({ description: 'Current liabilities section' })

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema =
  Schema.Schema.Type<
    typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema
  >

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema =
  Schema.Struct({
    long_term_provisions: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents money set aside for employee benefits such as gratuity',
        jsonSchemaExamples: [0],
      }),
    ),
    long_term_debt: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Represents amount of outstanding debt that has a maturity of 12 months or longer',
        jsonSchemaExamples: [109106000000],
      }),
    ),
    provision_for_risks_and_charges: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents funds set aside as assets to pay for anticipated future losses',
        jsonSchemaExamples: [24689000000],
      }),
    ),
    deferred_liabilities: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Represents revenue producing activity for which revenue has not yet been recognized, and is not expected to be recognized in the next 12 months',
        jsonSchemaExamples: [0],
      }),
    ),
    derivative_product_liabilities: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Represents the value of derivative financial instruments that a company has issued',
        jsonSchemaExamples: [0],
      }),
    ),
    other_non_current_liabilities: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents other non-current liabilities',
        jsonSchemaExamples: [28636000000],
      }),
    ),
    total_non_current_liabilities: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Represents total non-current liabilities',
        jsonSchemaExamples: [162431000000],
      }),
    ),
  }).annotate({ description: 'Non-current liabilities section' })

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema =
  Schema.Schema.Type<
    typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema
  >

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema = Schema.Struct({
  current_liabilities: Schema.optionalKey(
    GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema,
  ),
  non_current_liabilities: Schema.optionalKey(
    GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema,
  ),
  total_liabilities: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The sum of total_current_liabilities + total_non_current_liabilities',
      jsonSchemaExamples: [287912000000],
    }),
  ),
}).annotate({ description: 'Liabilities section of the balance sheet' })

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema = Schema.Schema.Type<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema = Schema.Struct({
  common_stock: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents net worth of investors shares, which is equal to the total_assets - total_liabilities',
      jsonSchemaExamples: [57365000000],
    }),
  ),
  retained_earnings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the profits earned minus dividends paid',
      jsonSchemaExamples: [5562000000],
    }),
  ),
  other_shareholders_equity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represents other not affecting retained earnings gains and looses',
      jsonSchemaExamples: [163000000],
    }),
  ),
  total_shareholders_equity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Represents the net worth of a company, which is the amount that would be returned to shareholders if a company's total assets were liquidated, and all of its debts were repaid",
      jsonSchemaExamples: [63090000000],
    }),
  ),
  additional_paid_in_capital: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents the additional paid-in capital, which is the amount shareholders have invested in a company above the par value of its stock',
    }),
  ),
  treasury_stock: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represents the value of shares that have been repurchased by the company and are held in its treasury',
    }),
  ),
  minority_interest: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Represents the portion of shareholders' equity that is attributable to minority shareholders in a subsidiary company",
    }),
  ),
}).annotate({ description: "Shareholders' equity section of the balance sheet" })

export type GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema =
  Schema.Schema.Type<typeof GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema>

export const GetBalanceSheet200ResponseBalanceSheetInnerSchema = Schema.Struct({
  fiscal_date: Schema.String.annotate({
    description: 'Date of fiscal period ending',
    jsonSchemaExamples: ['2021-09-30'],
  }),
  year: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Fiscal year', jsonSchemaExamples: [2022] }),
  ),
  assets: Schema.optionalKey(GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema),
  liabilities: Schema.optionalKey(GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema),
  shareholders_equity: Schema.optionalKey(
    GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema,
  ),
})

export type GetBalanceSheet200ResponseBalanceSheetInnerSchema = Schema.Schema.Type<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerSchema
>

export const GetBalanceSheet200ResponseSchema = Schema.Struct({
  meta: GetBalanceSheet200ResponseMetaSchema,
  balance_sheet: Schema.Array(GetBalanceSheet200ResponseBalanceSheetInnerSchema).annotate({
    description: 'Array of balance sheet records',
  }),
})

export type GetBalanceSheet200ResponseSchema = Schema.Schema.Type<
  typeof GetBalanceSheet200ResponseSchema
>

export const GetBalanceSheetConsolidated200ResponseSchema = Schema.Struct({
  balance_sheet: Schema.Array(BalanceSheetConsolidatedItemSchema).annotate({
    description: 'Balance sheet data',
  }),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
  ),
})

export type GetBalanceSheetConsolidated200ResponseSchema = Schema.Schema.Type<
  typeof GetBalanceSheetConsolidated200ResponseSchema
>

export const AdvancedRequestValueSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Requested url',
      jsonSchemaExamples: ['/time_series?symbol=AAPL&interval=1min&apikey=demo&outputsize=2'],
    }),
  ),
})

export type AdvancedRequestValueSchema = Schema.Schema.Type<typeof AdvancedRequestValueSchema>

export const Advanced200ResponseSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'HTTP status code', jsonSchemaExamples: [200] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of the request',
      jsonSchemaExamples: ['success'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description: 'Response data containing individual request results',
      jsonSchemaExamples: [
        {
          req_1: {
            response: {
              meta: {
                currency: 'USD',
                exchange: 'NASDAQ',
                exchange_timezone: 'America/New_York',
                interval: '1min',
                mic_code: 'XNGS',
                symbol: 'AAPL',
                type: 'Common Stock',
              },
              status: 'ok',
              values: [
                {
                  close: '248.6',
                  datetime: '2025-02-21 12:51:00',
                  high: '248.6',
                  low: '248.4',
                  open: '248.5',
                  volume: '22290',
                },
                {
                  close: '248.52',
                  datetime: '2025-02-21 12:50:00',
                  high: '248.59',
                  low: '248.43',
                  open: '248.52',
                  volume: '64085',
                },
              ],
            },
            status: 'success',
          },
          req_2: {
            response: { rate: 149.25999, symbol: 'USD/JPY', timestamp: 1740160260 },
            status: 'success',
          },
          req_3: {
            response: {
              amount: 18209.71933,
              rate: 149.25999,
              symbol: 'USD/JPY',
              timestamp: 1740160260,
            },
            status: 'success',
          },
        },
      ],
    }),
  ),
})

export type Advanced200ResponseSchema = Schema.Schema.Type<typeof Advanced200ResponseSchema>

export const GetTimeSeriesBBands200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['BBANDS - Bollinger Bands®'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [20] }),
  sd: Schema.Number.annotate({
    description: 'Number of standard deviations',
    jsonSchemaExamples: [2],
  }),
  ma_type: Schema.String.annotate({
    description: 'Moving average type',
    jsonSchemaExamples: ['SMA'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesBBands200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBBands200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBBands200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesBBands200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesBBands200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBBands200ResponseMetaSchema
>

export const GetTimeSeriesBBands200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  upper_band: Schema.String.annotate({
    description: 'Upper band value',
    jsonSchemaExamples: ['203.36511'],
  }),
  middle_band: Schema.String.annotate({
    description: 'Middle band value',
    jsonSchemaExamples: ['202.04999'],
  }),
  lower_band: Schema.String.annotate({
    description: 'Lower band value',
    jsonSchemaExamples: ['200.73486'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesBBands200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBBands200ResponseValuesInnerSchema
>

export const GetTimeSeriesBBands200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesBBands200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesBBands200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesBBands200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBBands200ResponseSchema
>

export const GetTimeSeriesBeta200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['BETA - Beta'],
  }),
  series_type_1: Schema.String.annotate({
    description: 'Price type used as the first part of technical indicator',
    jsonSchemaExamples: ['open'],
  }),
  series_type_2: Schema.String.annotate({
    description: 'Price type used as the second part of technical indicator',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesBeta200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBeta200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBeta200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesBeta200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesBeta200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBeta200ResponseMetaSchema
>

export const GetTimeSeriesBeta200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  beta: Schema.String.annotate({ description: 'Beta value', jsonSchemaExamples: ['-0.05742'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesBeta200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBeta200ResponseValuesInnerSchema
>

export const GetTimeSeriesBeta200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesBeta200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesBeta200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesBeta200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBeta200ResponseSchema
>

export const GetBonds200ResponseResultSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total number of matching instruments', jsonSchemaExamples: [6] }),
  list: Schema.Array(BondResponseItemSchema).annotate({ description: 'List of bonds' }),
})

export type GetBonds200ResponseResultSchema = Schema.Schema.Type<
  typeof GetBonds200ResponseResultSchema
>

export const GetBonds200ResponseSchema = Schema.Struct({
  result: GetBonds200ResponseResultSchema,
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetBonds200ResponseSchema = Schema.Schema.Type<typeof GetBonds200ResponseSchema>

export const GetTimeSeriesBop200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['BOP - Balance of Power'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesBop200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBop200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBop200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesBop200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesBop200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBop200ResponseMetaSchema
>

export const GetTimeSeriesBop200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  bop: Schema.String.annotate({ description: 'Bop value', jsonSchemaExamples: ['0.27231'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesBop200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBop200ResponseValuesInnerSchema
>

export const GetTimeSeriesBop200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesBop200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesBop200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesBop200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesBop200ResponseSchema
>

export const GetCashFlow200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Symbol ticker of instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the company',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of the cash flow data according to the ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Exchange timezone',
    jsonSchemaExamples: ['America/New_York'],
  }),
  period: Schema.String.annotate({
    description: 'Period of the cash flow data (Annual or Quarterly)',
    jsonSchemaExamples: ['Quarterly'],
  }),
}).annotate({ description: 'Meta information about the response' })

export type GetCashFlow200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetCashFlow200ResponseMetaSchema
>

export const GetCashFlow200ResponseSchema = Schema.Struct({
  meta: GetCashFlow200ResponseMetaSchema,
  cash_flow: Schema.Array(CashFlowStructSchema).annotate({ description: 'Cash flow data' }),
})

export type GetCashFlow200ResponseSchema = Schema.Schema.Type<typeof GetCashFlow200ResponseSchema>

export const GetCashFlowConsolidated200ResponseSchema = Schema.Struct({
  cash_flow: Schema.Array(CashFlowDataSchema).annotate({ description: 'Cash flow data' }),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
  ),
})

export type GetCashFlowConsolidated200ResponseSchema = Schema.Schema.Type<
  typeof GetCashFlowConsolidated200ResponseSchema
>

export const GetTimeSeriesCci200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['CCI - Commodity Channel Index'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [20] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesCci200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCci200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCci200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesCci200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesCci200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCci200ResponseMetaSchema
>

export const GetTimeSeriesCci200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  cci: Schema.String.annotate({ description: 'CCI value', jsonSchemaExamples: ['-122.30794'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesCci200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCci200ResponseValuesInnerSchema
>

export const GetTimeSeriesCci200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesCci200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesCci200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesCci200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCci200ResponseSchema
>

export const GetTimeSeriesCeil200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['CEIL - CEIL'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesCeil200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCeil200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCeil200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesCeil200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesCeil200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCeil200ResponseMetaSchema
>

export const GetTimeSeriesCeil200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ceil: Schema.String.annotate({ description: 'Ceil value', jsonSchemaExamples: ['202.0'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesCeil200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCeil200ResponseValuesInnerSchema
>

export const GetTimeSeriesCeil200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesCeil200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesCeil200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesCeil200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCeil200ResponseSchema
>

export const GetTimeSeriesCmo200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['CMO - Chande Momentum Oscillator'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesCmo200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCmo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCmo200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesCmo200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesCmo200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCmo200ResponseMetaSchema
>

export const GetTimeSeriesCmo200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  cmo: Schema.String.annotate({ description: 'CMO value', jsonSchemaExamples: ['-71.24979'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesCmo200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCmo200ResponseValuesInnerSchema
>

export const GetTimeSeriesCmo200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesCmo200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesCmo200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesCmo200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCmo200ResponseSchema
>

export const GetCommodities200ResponseSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Count', jsonSchemaExamples: [100] }),
  data: Schema.Array(CommoditiesResponseItemSchema).annotate({
    description: 'List of commodities',
    jsonSchemaExamples: [
      [
        {
          category: 'Energy Resource',
          description: 'Spot price per barrel of West Texas Intermediate crude oil.',
          name: 'Crude Oil WTI Spot',
          symbol: 'WTI/USD',
        },
        {
          category: 'Industrial Metal',
          description: 'Spot price per pound of copper.',
          name: 'Copper Spot',
          symbol: 'HG1',
        },
        {
          category: 'Precious Metal',
          description: 'Spot price per troy ounce of gold.',
          name: 'Gold Spot',
          symbol: 'XAU/USD',
        },
      ],
    ],
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetCommodities200ResponseSchema = Schema.Schema.Type<
  typeof GetCommodities200ResponseSchema
>

export const GetTimeSeriesCoppock200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['COPPOCK - Coppock Curve'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  wma_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of periods for weighted moving average',
      jsonSchemaExamples: [10],
    }),
  long_roc_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of periods for long term rate of change',
      jsonSchemaExamples: [14],
    }),
  short_roc_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of periods for short term rate of change',
      jsonSchemaExamples: [11],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesCoppock200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCoppock200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCoppock200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesCoppock200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesCoppock200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCoppock200ResponseMetaSchema
>

export const GetTimeSeriesCoppock200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  coppock: Schema.String.annotate({
    description: 'Coppock value',
    jsonSchemaExamples: ['-1.37253'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesCoppock200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCoppock200ResponseValuesInnerSchema
>

export const GetTimeSeriesCoppock200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesCoppock200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesCoppock200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesCoppock200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCoppock200ResponseSchema
>

export const GetTimeSeriesCorrel200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ["CORREL - Pearson's Correlation Coefficient"],
  }),
  series_type_1: Schema.String.annotate({
    description: 'Price type used as the first part of technical indicator',
    jsonSchemaExamples: ['open'],
  }),
  series_type_2: Schema.String.annotate({
    description: 'Price type used as the second part of technical indicator',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesCorrel200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCorrel200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCorrel200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesCorrel200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesCorrel200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCorrel200ResponseMetaSchema
>

export const GetTimeSeriesCorrel200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  correl: Schema.String.annotate({ description: 'Correl value', jsonSchemaExamples: ['0.93282'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesCorrel200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCorrel200ResponseValuesInnerSchema
>

export const GetTimeSeriesCorrel200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesCorrel200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesCorrel200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesCorrel200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCorrel200ResponseSchema
>

export const GetCountries200ResponseSchema = Schema.Struct({
  data: Schema.Array(CountryResponseItemSchema).annotate({
    description: 'List of countries with their ISO codes, names, capital, and currency',
  }),
})

export type GetCountries200ResponseSchema = Schema.Schema.Type<typeof GetCountries200ResponseSchema>

export const GetCrossListings200ResponseSchema = Schema.Struct({
  result: Schema.optionalKey(CrossListingsResultSchema),
})

export type GetCrossListings200ResponseSchema = Schema.Schema.Type<
  typeof GetCrossListings200ResponseSchema
>

export const GetTimeSeriesCrsi200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['CRSI - ConnorsRSI'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  rsi_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of periods for RSI used to calculate price momentum',
      jsonSchemaExamples: [3],
    }),
  up_down_length: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of periods for RSI used to calculate up/down trend',
      jsonSchemaExamples: [2],
    }),
  percent_rank_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of periods used to calculate PercentRank',
      jsonSchemaExamples: [100],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesCrsi200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCrsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCrsi200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesCrsi200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesCrsi200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCrsi200ResponseMetaSchema
>

export const GetTimeSeriesCrsi200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  crsi: Schema.String.annotate({ description: 'crsi value', jsonSchemaExamples: ['74.76102'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesCrsi200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCrsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesCrsi200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesCrsi200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesCrsi200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesCrsi200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCrsi200ResponseSchema
>

export const GetCryptocurrencies200ResponseSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Count', jsonSchemaExamples: [100] }),
  data: Schema.Array(CryptocurrencyResponseItemSchema).annotate({
    description: 'List of cryptocurrencies',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetCryptocurrencies200ResponseSchema = Schema.Schema.Type<
  typeof GetCryptocurrencies200ResponseSchema
>

export const GetCryptocurrencyExchanges200ResponseSchema = Schema.Struct({
  data: Schema.Array(CryptocurrencyExchangesResponseItemSchema).annotate({
    description: 'List of cryptocurrency exchanges',
    jsonSchemaExamples: [
      [{ name: 'Binance' }, { name: 'Coinbase Pro' }, { name: 'Kraken' }, { name: 'OKX' }],
    ],
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetCryptocurrencyExchanges200ResponseSchema = Schema.Schema.Type<
  typeof GetCryptocurrencyExchanges200ResponseSchema
>

export const GetCurrencyConversion200ResponseSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Requested currency symbol',
    jsonSchemaExamples: ['USD/JPY'],
  }),
  rate: Schema.Number.annotate({
    description: 'Real-time exchange rate for the corresponding symbol',
    jsonSchemaExamples: [105.12],
  }),
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Amount of converted currency',
      jsonSchemaExamples: [12824.64],
    }),
  ),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of the rate', jsonSchemaExamples: [1602714051] }),
})

export type GetCurrencyConversion200ResponseSchema = Schema.Schema.Type<
  typeof GetCurrencyConversion200ResponseSchema
>

export const GetTimeSeriesDema200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['DEMA - Double Exponential Moving Average'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesDema200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDema200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDema200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesDema200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesDema200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDema200ResponseMetaSchema
>

export const GetTimeSeriesDema200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  dema: Schema.String.annotate({ description: 'Dema value', jsonSchemaExamples: ['200.93371'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesDema200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDema200ResponseValuesInnerSchema
>

export const GetTimeSeriesDema200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesDema200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesDema200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesDema200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDema200ResponseSchema
>

export const GetDirectHolders200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker symbol of instrument',
    jsonSchemaExamples: ['7203'],
  }),
  name: Schema.String.annotate({ description: 'Name of symbol', jsonSchemaExamples: ['Elm Co.'] }),
  currency: Schema.String.annotate({
    description: 'Currency of the instrument according to the ISO 4217 standard',
    jsonSchemaExamples: ['SAR'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['Tadawul'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XSAU'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['Asia/Riyadh'],
  }),
}).annotate({ description: 'Meta information about the financial instrument' })

export type GetDirectHolders200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetDirectHolders200ResponseMetaSchema
>

export const GetDirectHolders200ResponseSchema = Schema.Struct({
  meta: GetDirectHolders200ResponseMetaSchema,
  direct_holders: Schema.Array(DirectHolderItemSchema).annotate({
    description: 'List of direct holders for the financial instrument',
  }),
})

export type GetDirectHolders200ResponseSchema = Schema.Schema.Type<
  typeof GetDirectHolders200ResponseSchema
>

export const GetTimeSeriesDiv200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['DIV - Arithmetic Division'],
  }),
  series_type_1: Schema.String.annotate({
    description: 'Price type used as the first part of technical indicator',
    jsonSchemaExamples: ['open'],
  }),
  series_type_2: Schema.String.annotate({
    description: 'Price type used as the second part of technical indicator',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesDiv200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDiv200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDiv200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesDiv200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesDiv200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDiv200ResponseMetaSchema
>

export const GetTimeSeriesDiv200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  div: Schema.String.annotate({ description: 'Div value', jsonSchemaExamples: ['1.00201'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesDiv200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDiv200ResponseValuesInnerSchema
>

export const GetTimeSeriesDiv200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesDiv200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesDiv200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesDiv200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDiv200ResponseSchema
>

export const GetDividends200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ticker symbol of instrument',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of symbol', jsonSchemaExamples: ['Apple Inc'] }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Currency in which instrument is traded',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Exchange where instrument is traded',
      jsonSchemaExamples: ['NASDAQ'],
    }),
  ),
  mic_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      jsonSchemaExamples: ['XNAS'],
    }),
  ),
  exchange_timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timezone of the exchange',
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
}).annotate({ description: 'Json object with request general information' })

export type GetDividends200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetDividends200ResponseMetaSchema
>

export const GetDividends200ResponseDividendsInnerSchema = Schema.Struct({
  ex_date: Schema.String.annotate({
    description: 'Stands for the ex date',
    jsonSchemaExamples: ['2021-08-06'],
  }),
  amount: Schema.Number.annotate({
    description: 'Stands for the payment amount',
    jsonSchemaExamples: [0.22],
  }),
})

export type GetDividends200ResponseDividendsInnerSchema = Schema.Schema.Type<
  typeof GetDividends200ResponseDividendsInnerSchema
>

export const GetDividends200ResponseSchema = Schema.Struct({
  meta: GetDividends200ResponseMetaSchema,
  dividends: Schema.Array(GetDividends200ResponseDividendsInnerSchema).annotate({
    description: 'List of dividends',
  }),
})

export type GetDividends200ResponseSchema = Schema.Schema.Type<typeof GetDividends200ResponseSchema>

export const GetTimeSeriesDpo200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['DPO - Detrended Price Oscillator'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [21] }),
  centered: Schema.Boolean.annotate({
    description: 'Specifies if there should be a shift to match the current price',
    jsonSchemaExamples: [false],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesDpo200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDpo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDpo200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesDpo200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesDpo200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDpo200ResponseMetaSchema
>

export const GetTimeSeriesDpo200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-04-01'],
  }),
  dpo: Schema.String.annotate({ description: 'DPO value', jsonSchemaExamples: ['-7.99619'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesDpo200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDpo200ResponseValuesInnerSchema
>

export const GetTimeSeriesDpo200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesDpo200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesDpo200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesDpo200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDpo200ResponseSchema
>

export const GetTimeSeriesDx200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['DX - Directional Movement Index'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [14] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesDx200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDx200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDx200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesDx200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesDx200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDx200ResponseMetaSchema
>

export const GetTimeSeriesDx200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  dx: Schema.String.annotate({ description: 'dx value', jsonSchemaExamples: ['68.70803'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesDx200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDx200ResponseValuesInnerSchema
>

export const GetTimeSeriesDx200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesDx200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesDx200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesDx200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesDx200ResponseSchema
>

export const GetEarliestTimestamp200ResponseSchema = Schema.Struct({
  unix_time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Datetime converted to UNIX timestamp',
      jsonSchemaExamples: [345479400],
    }),
  datetime: Schema.String.annotate({
    description: 'Earliest datetime, the format depends on interval',
    jsonSchemaExamples: ['1980-12-12'],
  }),
})

export type GetEarliestTimestamp200ResponseSchema = Schema.Schema.Type<
  typeof GetEarliestTimestamp200ResponseSchema
>

export const GetEarnings200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Symbol of the instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the company',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency in which the instrument is traded',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where the instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['America/New_York'],
  }),
}).annotate({ description: 'Metadata about the instrument' })

export type GetEarnings200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetEarnings200ResponseMetaSchema
>

export const GetEarnings200ResponseSchema = Schema.Struct({
  meta: GetEarnings200ResponseMetaSchema,
  earnings: Schema.Array(EarningsItemSchema).annotate({ description: 'List of earnings data' }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetEarnings200ResponseSchema = Schema.Schema.Type<typeof GetEarnings200ResponseSchema>

export const GetEarningsCalendar200ResponseEarningsValueInnerSchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Instrument symbol (ticker)',
      jsonSchemaExamples: ['BR'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full name of instrument',
      jsonSchemaExamples: ['Broadridge Financial Solutions Inc'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Currency in which instrument is traded by ISO 4217 standard',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Exchange where instrument is traded',
      jsonSchemaExamples: ['NYSE'],
    }),
  ),
  mic_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      jsonSchemaExamples: ['XNYS'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country where exchange is located',
      jsonSchemaExamples: ['United States'],
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
      jsonSchemaExamples: ['Time Not Supplied'],
    }),
  ),
  eps_estimate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Analyst estimate of the future company earning',
      jsonSchemaExamples: [1.72],
    }),
  ),
  eps_actual: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Actual value of reported earning',
      jsonSchemaExamples: [1.67],
    }),
  ),
  difference: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Delta between `eps_actual` and `eps_estimate`',
      jsonSchemaExamples: [-0.05],
    }),
  ),
  surprise_prc: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Surprise in percentage of the `eps_actual` related to `eps_estimate`',
      jsonSchemaExamples: [-2.9],
    }),
  ),
})

export type GetEarningsCalendar200ResponseEarningsValueInnerSchema = Schema.Schema.Type<
  typeof GetEarningsCalendar200ResponseEarningsValueInnerSchema
>

export const GetEarningsCalendar200ResponseSchema = Schema.Struct({
  earnings: Schema.Record(
    Schema.String,
    Schema.Array(GetEarningsCalendar200ResponseEarningsValueInnerSchema),
  ).annotate({ description: 'Map of dates to earnings data' }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetEarningsCalendar200ResponseSchema = Schema.Schema.Type<
  typeof GetEarningsCalendar200ResponseSchema
>

export const GetEarningsEstimate200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Symbol ticker of the instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the instrument',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency in which the instrument is traded',
    jsonSchemaExamples: ['USD'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['America/New_York'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where the instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNGS'],
  }),
  type: Schema.String.annotate({
    description: 'Type of the instrument',
    jsonSchemaExamples: ['Common Stock'],
  }),
}).annotate({ description: 'Meta information about the symbol' })

export type GetEarningsEstimate200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetEarningsEstimate200ResponseMetaSchema
>

export const GetEarningsEstimate200ResponseEarningsEstimateInnerSchema = Schema.Struct({
  date: Schema.String.annotate({
    description: 'Date of the earnings estimate',
    jsonSchemaExamples: ['2022-09-30'],
  }),
  period: Schema.String.annotate({
    description:
      'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
    jsonSchemaExamples: ['current_quarter'],
  }),
  number_of_analysts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that made the estimation',
        jsonSchemaExamples: [27],
      }),
  ),
  avg_estimate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average estimation across analysts',
      jsonSchemaExamples: [1.26],
    }),
  ),
  low_estimate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Lowest estimation given by an analyst',
      jsonSchemaExamples: [1.13],
    }),
  ),
  high_estimate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Highest estimation given by an analyst',
      jsonSchemaExamples: [1.35],
    }),
  ),
  year_ago_eps: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Average estimation of this period's earnings given a year ago",
      jsonSchemaExamples: [1.24],
    }),
  ),
})

export type GetEarningsEstimate200ResponseEarningsEstimateInnerSchema = Schema.Schema.Type<
  typeof GetEarningsEstimate200ResponseEarningsEstimateInnerSchema
>

export const GetEarningsEstimate200ResponseSchema = Schema.Struct({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  earnings_estimate: Schema.Array(
    GetEarningsEstimate200ResponseEarningsEstimateInnerSchema,
  ).annotate({ description: 'List of earnings estimates' }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetEarningsEstimate200ResponseSchema = Schema.Schema.Type<
  typeof GetEarningsEstimate200ResponseSchema
>

export const GetEdgarFilingsArchive200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker of the company',
    jsonSchemaExamples: ['AAPL'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange name where the company is listed',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market Identifier Code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNGS'],
  }),
  type: Schema.String.annotate({
    description: 'Issue type of the stock',
    jsonSchemaExamples: ['Common Stock'],
  }),
}).annotate({ description: 'Meta information about the company and listing' })

export type GetEdgarFilingsArchive200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetEdgarFilingsArchive200ResponseMetaSchema
>

export const GetEdgarFilingsArchive200ResponseSchema = Schema.Struct({
  meta: GetEdgarFilingsArchive200ResponseMetaSchema,
  values: Schema.Array(EdgarFilingValueSchema).annotate({ description: 'List of filings' }),
})

export type GetEdgarFilingsArchive200ResponseSchema = Schema.Schema.Type<
  typeof GetEdgarFilingsArchive200ResponseSchema
>

export const GetTimeSeriesEma200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['EMA - Exponential Moving Average'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesEma200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesEma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesEma200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesEma200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesEma200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesEma200ResponseMetaSchema
>

export const GetTimeSeriesEma200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ema: Schema.String.annotate({ description: 'EMA value', jsonSchemaExamples: ['201.38109'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesEma200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesEma200ResponseValuesInnerSchema
>

export const GetTimeSeriesEma200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesEma200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesEma200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesEma200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesEma200ResponseSchema
>

export const GetEod200ResponseSchema = Schema.Struct({
  symbol: Schema.String.annotate({ description: 'Symbol passed', jsonSchemaExamples: ['AAPL'] }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      jsonSchemaExamples: ['XNAS'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Currency in which instrument is denominated',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  datetime: Schema.String.annotate({
    description:
      'Datetime in defined timezone referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2021-09-16'],
  }),
  close: Schema.String.annotate({
    description: 'The most recent end of day close price',
    jsonSchemaExamples: ['148.79'],
  }),
})

export type GetEod200ResponseSchema = Schema.Schema.Type<typeof GetEod200ResponseSchema>

export const GetEpsRevisions200ResponseEpsRevisionInnerSchema = Schema.Struct({
  date: Schema.String.annotate({
    description: 'Date of the EPS estimate',
    jsonSchemaExamples: ['2022-09-30'],
  }),
  period: Schema.String.annotate({
    description:
      'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
    jsonSchemaExamples: ['current_quarter'],
  }),
  up_last_week: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of up revisions over the last 7 days',
        jsonSchemaExamples: [1],
      }),
  ),
  up_last_month: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of up revisions over the last 30 days',
        jsonSchemaExamples: [5],
      }),
  ),
  down_last_week: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of down revisions over the last 7 days',
        jsonSchemaExamples: [0],
      }),
  ),
  down_last_month: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of down revisions over the last 30 days',
        jsonSchemaExamples: [0],
      }),
  ),
})

export type GetEpsRevisions200ResponseEpsRevisionInnerSchema = Schema.Schema.Type<
  typeof GetEpsRevisions200ResponseEpsRevisionInnerSchema
>

export const GetEpsRevisions200ResponseSchema = Schema.Struct({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  eps_revision: Schema.Array(GetEpsRevisions200ResponseEpsRevisionInnerSchema).annotate({
    description: 'EPS revision data',
  }),
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetEpsRevisions200ResponseSchema = Schema.Schema.Type<
  typeof GetEpsRevisions200ResponseSchema
>

export const GetEpsTrend200ResponseEpsTrendInnerSchema = Schema.Struct({
  date: Schema.String.annotate({
    description: 'Date of the estimation',
    jsonSchemaExamples: ['2022-09-30'],
  }),
  period: Schema.String.annotate({
    description:
      'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
    jsonSchemaExamples: ['current_quarter'],
  }),
  current_estimate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Actual EPS estimation for the period',
      jsonSchemaExamples: [1.26],
    }),
  ),
  '7_days_ago': Schema.optionalKey(
    Schema.Number.annotate({
      description: 'EPS estimation value 7 days ago',
      jsonSchemaExamples: [1.26],
    }),
  ),
  '30_days_ago': Schema.optionalKey(
    Schema.Number.annotate({
      description: 'EPS estimation value 30 days ago',
      jsonSchemaExamples: [1.31],
    }),
  ),
  '60_days_ago': Schema.optionalKey(
    Schema.Number.annotate({
      description: 'EPS estimation value 60 days ago',
      jsonSchemaExamples: [1.32],
    }),
  ),
  '90_days_ago': Schema.optionalKey(
    Schema.Number.annotate({
      description: 'EPS estimation value 90 days ago',
      jsonSchemaExamples: [1.33],
    }),
  ),
})

export type GetEpsTrend200ResponseEpsTrendInnerSchema = Schema.Schema.Type<
  typeof GetEpsTrend200ResponseEpsTrendInnerSchema
>

export const GetEpsTrend200ResponseSchema = Schema.Struct({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  eps_trend: Schema.Array(GetEpsTrend200ResponseEpsTrendInnerSchema).annotate({
    description: 'EPS trend data',
  }),
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetEpsTrend200ResponseSchema = Schema.Schema.Type<typeof GetEpsTrend200ResponseSchema>

export const GetEtf200ResponseSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Count', jsonSchemaExamples: [100] }),
  data: Schema.Array(EtfResponseItemSchema).annotate({ description: 'List of ETFs' }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetEtf200ResponseSchema = Schema.Schema.Type<typeof GetEtf200ResponseSchema>

export const GetETFsFamily200ResponseSchema = Schema.Struct({
  result: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description: 'List of fund families by country',
    jsonSchemaExamples: [
      {
        India: ['Aberdeen Standard Fund Managers Limited', 'Aditya Birla Sun Life AMC Ltd'],
        'United States': ['Aegon Asset Management UK PLC', 'Ampega Investment GmbH', 'Aviva SpA'],
      },
    ],
  }),
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetETFsFamily200ResponseSchema = Schema.Schema.Type<
  typeof GetETFsFamily200ResponseSchema
>

export const GetETFsList200ResponseResultSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total number of matching funds', jsonSchemaExamples: [1000] }),
  list: Schema.Array(ETFsListResponseItemSchema).annotate({ description: 'List of ETFs' }),
})

export type GetETFsList200ResponseResultSchema = Schema.Schema.Type<
  typeof GetETFsList200ResponseResultSchema
>

export const GetETFsList200ResponseSchema = Schema.Struct({
  result: GetETFsList200ResponseResultSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetETFsList200ResponseSchema = Schema.Schema.Type<typeof GetETFsList200ResponseSchema>

export const GetETFsType200ResponseSchema = Schema.Struct({
  result: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description: 'List of fund types by country',
    jsonSchemaExamples: [
      {
        Singapore: ['Property - Indirect Asia', 'Sector Equity Water'],
        'United States': ['Asia-Pacific ex-Japan Equity', 'EUR Flexible Allocation - Global'],
      },
    ],
  }),
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetETFsType200ResponseSchema = Schema.Schema.Type<typeof GetETFsType200ResponseSchema>

export const GetETFsWorld200ResponseEtfSummarySchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'All available fund types segmented by country',
    jsonSchemaExamples: ['IVV'],
  }),
  name: Schema.String.annotate({
    description: 'Fund name',
    jsonSchemaExamples: ['iShares Core S&P 500 ETF'],
  }),
  fund_family: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Investment company that manages the fund',
      jsonSchemaExamples: ['iShares'],
    }),
  ),
  fund_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the fund',
      jsonSchemaExamples: ['Large Blend'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency of fund price', jsonSchemaExamples: ['USD'] }),
  ),
  share_class_inception_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from which the fund started operations and the returns are calculated',
      jsonSchemaExamples: ['2000-11-13'],
    }),
  ),
  ytd_return: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of profit of the fund since the first trading day of the current calendar year',
      jsonSchemaExamples: [-0.0537],
    }),
  ),
  expense_ratio_net: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
      jsonSchemaExamples: [-0.004],
    }),
  ),
  yield: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Income returned to its investors through interest and dividends generated by the fund's investments",
      jsonSchemaExamples: [0.0133],
    }),
  ),
  nav: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net Asset Value: fund value minus liabilities',
      jsonSchemaExamples: [413.24],
    }),
  ),
  last_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Last price of the fund', jsonSchemaExamples: [413.24] }),
  ),
  turnover_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage rate at which ETF replaces its holdings on investment every year',
      jsonSchemaExamples: [0.04],
    }),
  ),
  net_assets: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Total assets of a fund minus its total liabilities',
        jsonSchemaExamples: [753409982464],
      }),
  ),
  overview: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the fund',
      jsonSchemaExamples: [
        "The investment seeks to track the performance of the Standard & Poor's 500...",
      ],
    }),
  ),
}).annotate({ description: 'A brief summary of a etf' })

export type GetETFsWorld200ResponseEtfSummarySchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfSummarySchema
>

export const GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema = Schema.Struct({
  period: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Period of trailing returns',
      jsonSchemaExamples: ['ytd'],
    }),
  ),
  share_class_return: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund returns (%) generated over a given period',
      jsonSchemaExamples: [-0.0751],
    }),
  ),
  category_return: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Same category average returns (%) generated over a given period',
      jsonSchemaExamples: [0.1484],
    }),
  ),
})

export type GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema
>

export const GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema = Schema.Struct({
  year: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Year of total returns', jsonSchemaExamples: [2021] }),
  ),
  share_class_return: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund total returns (%) generated over a given year',
      jsonSchemaExamples: [0.2866],
    }),
  ),
  category_return: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Same category average total returns (%) generated over a given year',
      jsonSchemaExamples: [0],
    }),
  ),
})

export type GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema
>

export const GetETFsWorld200ResponseEtfPerformanceSchema = Schema.Struct({
  trailing_returns: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema).annotate({
      description:
        'Performance returns of the fund and its category over various trailing time periods',
    }),
  ),
  annual_total_returns: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema).annotate({
      description: 'Fund and category total returns (%) for each calendar year',
    }),
  ),
}).annotate({ description: 'Detailed performance of a etf' })

export type GetETFsWorld200ResponseEtfPerformanceSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfPerformanceSchema
>

export const GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema = Schema.Struct({
  period: Schema.optionalKey(
    Schema.String.annotate({ description: 'Period of a measure', jsonSchemaExamples: ['3_year'] }),
  ),
  alpha: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Alpha score of a fund', jsonSchemaExamples: [-0.03] }),
  ),
  alpha_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Average alpha score of a fund's category",
      jsonSchemaExamples: [-0.02],
    }),
  ),
  beta: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Beta score of a fund', jsonSchemaExamples: [1] }),
  ),
  beta_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Average beta score of a fund's category",
      jsonSchemaExamples: [0.01],
    }),
  ),
  mean_annual_return: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Mean annual return of a fund',
      jsonSchemaExamples: [1.58],
    }),
  ),
  mean_annual_return_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Average mean annual return of a fund's category",
      jsonSchemaExamples: [0.01],
    }),
  ),
  r_squared: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'R-squared metric of a fund',
      jsonSchemaExamples: [100],
    }),
  ),
  r_squared_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Average r-squared metric of a fund's category",
      jsonSchemaExamples: [0.95],
    }),
  ),
  std: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Standard deviation of a fund',
      jsonSchemaExamples: [18.52],
    }),
  ),
  std_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Average standard deviation of a fund's category",
      jsonSchemaExamples: [0.19],
    }),
  ),
  sharpe_ratio: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Sharpe ratio of a fund', jsonSchemaExamples: [0.95] }),
  ),
  sharpe_ratio_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Average sharpe ratio of a fund's category",
      jsonSchemaExamples: [0.01],
    }),
  ),
  treynor_ratio: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Treynor ratio of a fund', jsonSchemaExamples: [17.41] }),
  ),
  treynor_ratio_category: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Average treynor ratio of a fund's category",
      jsonSchemaExamples: [0.16],
    }),
  ),
})

export type GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema
>

export const GetETFsWorld200ResponseEtfRiskValuationMetricsSchema = Schema.Struct({
  price_to_earnings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund price to earnings metric',
      jsonSchemaExamples: [26.46],
    }),
  ),
  price_to_book: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund price to book metric',
      jsonSchemaExamples: [4.42],
    }),
  ),
  price_to_sales: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund price to sales metric',
      jsonSchemaExamples: [2.96],
    }),
  ),
  price_to_cashflow: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fund price to cashflow metric',
      jsonSchemaExamples: [17.57],
    }),
  ),
}).annotate({ description: 'Valuation ratios and metrics of the fund and its category' })

export type GetETFsWorld200ResponseEtfRiskValuationMetricsSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfRiskValuationMetricsSchema
>

export const GetETFsWorld200ResponseEtfRiskSchema = Schema.Struct({
  volatility_measures: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema).annotate({
      description:
        'Risk and volatility statistics of the fund and its category over different periods',
    }),
  ),
  valuation_metrics: Schema.optionalKey(GetETFsWorld200ResponseEtfRiskValuationMetricsSchema),
}).annotate({ description: 'Risk metrics of a etf' })

export type GetETFsWorld200ResponseEtfRiskSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfRiskSchema
>

export const GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema = Schema.Struct({
  sector: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sector category of a fund exposure',
      jsonSchemaExamples: ['Technology'],
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Weight of a fund exposure in a sector',
      jsonSchemaExamples: [0.2424],
    }),
  ),
})

export type GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country name', jsonSchemaExamples: ['United Kingdom'] }),
  ),
  allocation: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Percentages of a fund's net assets distributed to securities of the country",
      jsonSchemaExamples: [0.9855],
    }),
  ),
})

export type GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema = Schema.Struct({
  cash: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of overall portfolio composition in cash',
      jsonSchemaExamples: [0.0004],
    }),
  ),
  stocks: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of overall portfolio composition in stocks',
      jsonSchemaExamples: [0.9996],
    }),
  ),
  preferred_stocks: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of overall portfolio composition in preferred stocks',
      jsonSchemaExamples: [0],
    }),
  ),
  convertables: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of overall portfolio composition in convertable securities',
      jsonSchemaExamples: [0],
    }),
  ),
  bonds: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of overall portfolio composition in bond',
      jsonSchemaExamples: [0],
    }),
  ),
  others: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of overall portfolio composition in other forms of holding',
      jsonSchemaExamples: [0],
    }),
  ),
}).annotate({
  description: 'Asset allocation of a fund by different asset classes and their respective weights',
})

export type GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema
>

export const GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Symbol ticker of a holding instrument',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of a holding instrument',
      jsonSchemaExamples: ['Apple Inc'],
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Exchange where instrument is traded',
      jsonSchemaExamples: ['NASDAQ'],
    }),
  ),
  mic_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      jsonSchemaExamples: ['XNAS'],
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Weight of a holding instrument in overall portfolio composition',
      jsonSchemaExamples: [0.0592],
    }),
  ),
})

export type GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema =
  Schema.Struct({
    fund: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Average maturity of bond holding of a fund',
        jsonSchemaExamples: [6.65],
      }),
    ),
    category: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Average maturity of bond holding of funds in the same category',
        jsonSchemaExamples: [7.81],
      }),
    ),
  }).annotate({ description: 'Average credit rating of bond holding of a fund' })

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema =
  Schema.Schema.Type<typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema =
  Schema.Struct({
    fund: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Average duration of bond holding of a fund',
        jsonSchemaExamples: [5.72],
      }),
    ),
    category: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Average duration of bond holding of funds in the same category',
        jsonSchemaExamples: [5.64],
      }),
    ),
  }).annotate({ description: 'Average duration of bond holding of a fund' })

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema =
  Schema.Schema.Type<typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema =
  Schema.Struct({
    grade: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Rating of bond holding of a fund from AAA to below B',
        jsonSchemaExamples: ['AAA'],
      }),
    ),
    weight: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Weight of bond holding in fund portfolio',
        jsonSchemaExamples: [0],
      }),
    ),
  })

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema =
  Schema.Schema.Type<
    typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema
  >

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema = Schema.Struct({
  average_maturity: Schema.optionalKey(
    GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema,
  ),
  average_duration: Schema.optionalKey(
    GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema,
  ),
  credit_quality: Schema.optionalKey(
    Schema.Array(
      GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema,
    ).annotate({
      description:
        'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
    }),
  ),
}).annotate({ description: 'Breakdown of the fund’s portfolio by bond holding characteristics' })

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema
>

export const GetETFsWorld200ResponseEtfCompositionSchema = Schema.Struct({
  major_market_sectors: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema).annotate({
      description:
        'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
    }),
  ),
  country_allocation: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema).annotate({
      description: 'Breakdown of the fund’s portfolio by country and their respective weights',
    }),
  ),
  asset_allocation: Schema.optionalKey(GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema),
  top_holdings: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema).annotate({
      description:
        'Top holdings of a fund with their respective weights in the overall portfolio composition',
    }),
  ),
  bond_breakdown: Schema.optionalKey(GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema),
}).annotate({ description: 'Composition of a etf' })

export type GetETFsWorld200ResponseEtfCompositionSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfCompositionSchema
>

export const GetETFsWorld200ResponseEtfSchema = Schema.Struct({
  summary: Schema.optionalKey(GetETFsWorld200ResponseEtfSummarySchema),
  performance: Schema.optionalKey(GetETFsWorld200ResponseEtfPerformanceSchema),
  risk: Schema.optionalKey(GetETFsWorld200ResponseEtfRiskSchema),
  composition: Schema.optionalKey(GetETFsWorld200ResponseEtfCompositionSchema),
}).annotate({ description: 'Etf information' })

export type GetETFsWorld200ResponseEtfSchema = Schema.Schema.Type<
  typeof GetETFsWorld200ResponseEtfSchema
>

export const GetETFsWorld200ResponseSchema = Schema.Struct({
  etf: GetETFsWorld200ResponseEtfSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetETFsWorld200ResponseSchema = Schema.Schema.Type<typeof GetETFsWorld200ResponseSchema>

export const GetETFsWorldComposition200ResponseEtfCompositionSchema = Schema.Struct({
  major_market_sectors: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema).annotate({
      description:
        'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
    }),
  ),
  country_allocation: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema).annotate({
      description: 'Breakdown of the fund’s portfolio by country and their respective weights',
    }),
  ),
  asset_allocation: Schema.optionalKey(GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema),
  top_holdings: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema).annotate({
      description:
        'Top holdings of a fund with their respective weights in the overall portfolio composition',
    }),
  ),
  bond_breakdown: Schema.optionalKey(GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema),
}).annotate({ description: 'Composition of a etf' })

export type GetETFsWorldComposition200ResponseEtfCompositionSchema = Schema.Schema.Type<
  typeof GetETFsWorldComposition200ResponseEtfCompositionSchema
>

export const GetETFsWorldComposition200ResponseEtfSchema = Schema.Struct({
  composition: Schema.optionalKey(GetETFsWorldComposition200ResponseEtfCompositionSchema),
}).annotate({ description: 'Etf information' })

export type GetETFsWorldComposition200ResponseEtfSchema = Schema.Schema.Type<
  typeof GetETFsWorldComposition200ResponseEtfSchema
>

export const GetETFsWorldComposition200ResponseSchema = Schema.Struct({
  etf: GetETFsWorldComposition200ResponseEtfSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetETFsWorldComposition200ResponseSchema = Schema.Schema.Type<
  typeof GetETFsWorldComposition200ResponseSchema
>

export const GetETFsWorldPerformance200ResponseEtfPerformanceSchema = Schema.Struct({
  trailing_returns: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema).annotate({
      description:
        'Performance returns of the fund and its category over various trailing time periods',
    }),
  ),
  annual_total_returns: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema).annotate({
      description: 'Fund and category total returns (%) for each calendar year',
    }),
  ),
}).annotate({ description: 'Detailed performance of a etf' })

export type GetETFsWorldPerformance200ResponseEtfPerformanceSchema = Schema.Schema.Type<
  typeof GetETFsWorldPerformance200ResponseEtfPerformanceSchema
>

export const GetETFsWorldPerformance200ResponseEtfSchema = Schema.Struct({
  performance: Schema.optionalKey(GetETFsWorldPerformance200ResponseEtfPerformanceSchema),
}).annotate({ description: 'Etf information' })

export type GetETFsWorldPerformance200ResponseEtfSchema = Schema.Schema.Type<
  typeof GetETFsWorldPerformance200ResponseEtfSchema
>

export const GetETFsWorldPerformance200ResponseSchema = Schema.Struct({
  etf: GetETFsWorldPerformance200ResponseEtfSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetETFsWorldPerformance200ResponseSchema = Schema.Schema.Type<
  typeof GetETFsWorldPerformance200ResponseSchema
>

export const GetETFsWorldRisk200ResponseEtfRiskSchema = Schema.Struct({
  volatility_measures: Schema.optionalKey(
    Schema.Array(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema).annotate({
      description:
        'Risk and volatility statistics of the fund and its category over different periods',
    }),
  ),
  valuation_metrics: Schema.optionalKey(GetETFsWorld200ResponseEtfRiskValuationMetricsSchema),
}).annotate({ description: 'Risk metrics of a etf' })

export type GetETFsWorldRisk200ResponseEtfRiskSchema = Schema.Schema.Type<
  typeof GetETFsWorldRisk200ResponseEtfRiskSchema
>

export const GetETFsWorldRisk200ResponseEtfSchema = Schema.Struct({
  risk: Schema.optionalKey(GetETFsWorldRisk200ResponseEtfRiskSchema),
}).annotate({ description: 'Etf information' })

export type GetETFsWorldRisk200ResponseEtfSchema = Schema.Schema.Type<
  typeof GetETFsWorldRisk200ResponseEtfSchema
>

export const GetETFsWorldRisk200ResponseSchema = Schema.Struct({
  etf: GetETFsWorldRisk200ResponseEtfSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetETFsWorldRisk200ResponseSchema = Schema.Schema.Type<
  typeof GetETFsWorldRisk200ResponseSchema
>

export const GetETFsWorldSummary200ResponseEtfSummarySchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'All available fund types segmented by country',
    jsonSchemaExamples: ['IVV'],
  }),
  name: Schema.String.annotate({
    description: 'Fund name',
    jsonSchemaExamples: ['iShares Core S&P 500 ETF'],
  }),
  fund_family: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Investment company that manages the fund',
      jsonSchemaExamples: ['iShares'],
    }),
  ),
  fund_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the fund',
      jsonSchemaExamples: ['Large Blend'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency of fund price', jsonSchemaExamples: ['USD'] }),
  ),
  share_class_inception_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from which the fund started operations and the returns are calculated',
      jsonSchemaExamples: ['2000-11-13'],
    }),
  ),
  ytd_return: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of profit of the fund since the first trading day of the current calendar year',
      jsonSchemaExamples: [-0.0537],
    }),
  ),
  expense_ratio_net: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
      jsonSchemaExamples: [-0.004],
    }),
  ),
  yield: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Income returned to its investors through interest and dividends generated by the fund's investments",
      jsonSchemaExamples: [0.0133],
    }),
  ),
  nav: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net Asset Value: fund value minus liabilities',
      jsonSchemaExamples: [413.24],
    }),
  ),
  last_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Last price of the fund', jsonSchemaExamples: [413.24] }),
  ),
  turnover_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage rate at which ETF replaces its holdings on investment every year',
      jsonSchemaExamples: [0.04],
    }),
  ),
  net_assets: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Total assets of a fund minus its total liabilities',
        jsonSchemaExamples: [753409982464],
      }),
  ),
  overview: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the fund',
      jsonSchemaExamples: [
        "The investment seeks to track the performance of the Standard & Poor's 500...",
      ],
    }),
  ),
}).annotate({ description: 'A brief summary of a ETF' })

export type GetETFsWorldSummary200ResponseEtfSummarySchema = Schema.Schema.Type<
  typeof GetETFsWorldSummary200ResponseEtfSummarySchema
>

export const GetETFsWorldSummary200ResponseEtfSchema = Schema.Struct({
  summary: Schema.optionalKey(GetETFsWorldSummary200ResponseEtfSummarySchema),
}).annotate({ description: 'Etf information' })

export type GetETFsWorldSummary200ResponseEtfSchema = Schema.Schema.Type<
  typeof GetETFsWorldSummary200ResponseEtfSchema
>

export const GetETFsWorldSummary200ResponseSchema = Schema.Struct({
  etf: GetETFsWorldSummary200ResponseEtfSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetETFsWorldSummary200ResponseSchema = Schema.Schema.Type<
  typeof GetETFsWorldSummary200ResponseSchema
>

export const GetExchangeRate200ResponseSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Requested currency symbol',
    jsonSchemaExamples: ['USD/JPY'],
  }),
  rate: Schema.Number.annotate({
    description: 'Real-time exchange rate for the corresponding symbol',
    jsonSchemaExamples: [105.12],
  }),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp of the rate', jsonSchemaExamples: [1602714051] }),
})

export type GetExchangeRate200ResponseSchema = Schema.Schema.Type<
  typeof GetExchangeRate200ResponseSchema
>

export const GetExchangeSchedule200ResponseSchema = Schema.Struct({
  data: Schema.Array(ExchangeScheduleResponseItemSchema),
})

export type GetExchangeSchedule200ResponseSchema = Schema.Schema.Type<
  typeof GetExchangeSchedule200ResponseSchema
>

export const GetExchanges200ResponseSchema = Schema.Struct({
  data: Schema.Array(ExchangesResponseItemSchema).annotate({ description: 'List of exchanges' }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetExchanges200ResponseSchema = Schema.Schema.Type<typeof GetExchanges200ResponseSchema>

export const GetTimeSeriesExp200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['EXP - Exponential'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesExp200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesExp200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesExp200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesExp200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesExp200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesExp200ResponseMetaSchema
>

export const GetTimeSeriesExp200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  exp: Schema.String.annotate({
    description: 'Exp value',
    jsonSchemaExamples: ['2.0649375034375067e+87'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesExp200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesExp200ResponseValuesInnerSchema
>

export const GetTimeSeriesExp200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesExp200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesExp200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesExp200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesExp200ResponseSchema
>

export const GetTimeSeriesFloor200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['FLOOR - FLOOR'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesFloor200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesFloor200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesFloor200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesFloor200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesFloor200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesFloor200ResponseMetaSchema
>

export const GetTimeSeriesFloor200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  floor: Schema.String.annotate({ description: 'Floor value', jsonSchemaExamples: ['201.0'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesFloor200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesFloor200ResponseValuesInnerSchema
>

export const GetTimeSeriesFloor200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesFloor200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesFloor200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesFloor200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesFloor200ResponseSchema
>

export const GetForexPairs200ResponseSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Count', jsonSchemaExamples: [100] }),
  data: Schema.Array(ForexResponseItemSchema).annotate({ description: 'List of forex pairs' }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetForexPairs200ResponseSchema = Schema.Schema.Type<
  typeof GetForexPairs200ResponseSchema
>

export const GetFundHolders200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker symbol of instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of symbol',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of the instrument according to the ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['America/New_York'],
  }),
}).annotate({ description: 'Meta information about the financial instrument' })

export type GetFundHolders200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetFundHolders200ResponseMetaSchema
>

export const GetFundHolders200ResponseSchema = Schema.Struct({
  meta: GetFundHolders200ResponseMetaSchema,
  fund_holders: Schema.Array(FundHolderItemSchema).annotate({
    description: 'List of fund holders for the financial instrument',
  }),
})

export type GetFundHolders200ResponseSchema = Schema.Schema.Type<
  typeof GetFundHolders200ResponseSchema
>

export const GetFunds200ResponseResultSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total number of matching instruments', jsonSchemaExamples: [84799] }),
  list: Schema.Array(FundResponseItemSchema).annotate({ description: 'List of funds' }),
})

export type GetFunds200ResponseResultSchema = Schema.Schema.Type<
  typeof GetFunds200ResponseResultSchema
>

export const GetFunds200ResponseSchema = Schema.Struct({
  result: GetFunds200ResponseResultSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetFunds200ResponseSchema = Schema.Schema.Type<typeof GetFunds200ResponseSchema>

export const GetGrowthEstimates200ResponseGrowthEstimatesSchema = Schema.Struct({
  current_quarter: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Estimated EPS growth for the current quarter vs a year ago, as a decimal (0.1 = 10%)',
      jsonSchemaExamples: [0.016],
    }),
  ),
  next_quarter: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Estimated EPS growth for the next quarter vs a year ago, as a decimal (0.1 = 10%)',
      jsonSchemaExamples: [0.01],
    }),
  ),
  current_year: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Estimated EPS growth for the current fiscal year vs a year ago, as a decimal (0.1 = 10%)',
      jsonSchemaExamples: [0.087],
    }),
  ),
  next_year: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Estimated EPS growth for the next fiscal year vs a year ago, as a decimal (0.1 = 10%)',
      jsonSchemaExamples: [0.055999998],
    }),
  ),
  next_5_years_pa: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Estimated annual EPS growth over the next 5 years, as a decimal (0.1 = 10%). Derived from consensus EPS estimates for the current and next fiscal year, converging to the company's historical 5-year growth; not a separate long-term analyst consensus. `null` if fewer than 3 analysts cover the company.",
      jsonSchemaExamples: [0.094799995],
    }),
  ),
  past_5_years_pa: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Annual EPS growth over the past 5 years, as a decimal (0.1 = 10%)',
      jsonSchemaExamples: [0.23867],
    }),
  ),
}).annotate({ description: 'Growth estimates data' })

export type GetGrowthEstimates200ResponseGrowthEstimatesSchema = Schema.Schema.Type<
  typeof GetGrowthEstimates200ResponseGrowthEstimatesSchema
>

export const GetGrowthEstimates200ResponseSchema = Schema.Struct({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  growth_estimates: Schema.optionalKey(GetGrowthEstimates200ResponseGrowthEstimatesSchema),
  status: Schema.String.annotate({
    description: 'Status of the request',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetGrowthEstimates200ResponseSchema = Schema.Schema.Type<
  typeof GetGrowthEstimates200ResponseSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['HEIKINASHICANDLES - Heikin-Ashi Candles'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesHeikinashiCandles200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHeikinashiCandles200ResponseMetaSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  heikinhighs: Schema.String.annotate({
    description: 'Heikin-Ashi highs value',
    jsonSchemaExamples: ['201.25599'],
  }),
  heikinopens: Schema.String.annotate({
    description: 'Heikin-Ashi opens value',
    jsonSchemaExamples: ['200.9825'],
  }),
  heikincloses: Schema.String.annotate({
    description: 'Heikin-Ashi closes value',
    jsonSchemaExamples: ['201.02449'],
  }),
  heikinlows: Schema.String.annotate({
    description: 'Heikin-Ashi lows value',
    jsonSchemaExamples: ['200.85199'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesHeikinashiCandles200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesHeikinashiCandles200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHeikinashiCandles200ResponseSchema
>

export const GetTimeSeriesHlc3200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['HLC3 - High, Low, Close Average Values'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesHlc3200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHlc3200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHlc3200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesHlc3200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesHlc3200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHlc3200ResponseMetaSchema
>

export const GetTimeSeriesHlc3200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  hlc3: Schema.String.annotate({ description: 'hlc3 value', jsonSchemaExamples: ['201.05266'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesHlc3200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHlc3200ResponseValuesInnerSchema
>

export const GetTimeSeriesHlc3200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesHlc3200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesHlc3200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesHlc3200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHlc3200ResponseSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['HT_DCPERIOD - Hilbert Transform Dominant Cycle Period'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesHtDcPeriod200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtDcPeriod200ResponseMetaSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ht_dcperiod: Schema.String.annotate({
    description: 'ht_dcperiod value',
    jsonSchemaExamples: ['28.12565'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesHtDcPeriod200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesHtDcPeriod200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtDcPeriod200ResponseSchema
>

export const GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['HT_DCPHASE - Hilbert Transform Dominant Cycle Phase'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtDcPhase200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesHtDcPhase200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtDcPhase200ResponseMetaSchema
>

export const GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ht_dcphase: Schema.String.annotate({
    description: 'HT_DCPHASE value',
    jsonSchemaExamples: ['-38.50975'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtDcPhase200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesHtDcPhase200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesHtDcPhase200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtDcPhase200ResponseSchema
>

export const GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['HT_PHASOR - Hilbert Transform Phasor Components'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtPhasor200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesHtPhasor200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtPhasor200ResponseMetaSchema
>

export const GetTimeSeriesHtPhasor200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  in_phase: Schema.String.annotate({
    description: 'In_phase value',
    jsonSchemaExamples: ['-0.56826'],
  }),
  quadrature: Schema.String.annotate({
    description: 'Quadrature value',
    jsonSchemaExamples: ['-0.43318'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesHtPhasor200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtPhasor200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtPhasor200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesHtPhasor200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesHtPhasor200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesHtPhasor200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtPhasor200ResponseSchema
>

export const GetTimeSeriesHtSine200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['HT_SINE - Hilbert Transform SineWave'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesHtSine200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtSine200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtSine200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesHtSine200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesHtSine200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtSine200ResponseMetaSchema
>

export const GetTimeSeriesHtSine200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ht_sine: Schema.String.annotate({
    description: 'ht_sine value',
    jsonSchemaExamples: ['-0.62265'],
  }),
  ht_leadsine: Schema.String.annotate({
    description: 'ht_leadsine value',
    jsonSchemaExamples: ['0.11303'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesHtSine200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtSine200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtSine200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesHtSine200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesHtSine200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesHtSine200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtSine200ResponseSchema
>

export const GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['HT_TRENDLINE - Hilbert Transform Instantaneous Trendline'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtTrendline200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesHtTrendline200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtTrendline200ResponseMetaSchema
>

export const GetTimeSeriesHtTrendline200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ht_trendline: Schema.String.annotate({
    description: 'HT_TRENDLINE value',
    jsonSchemaExamples: ['202.26597'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesHtTrendline200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtTrendline200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtTrendline200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesHtTrendline200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesHtTrendline200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesHtTrendline200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtTrendline200ResponseSchema
>

export const GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['HT_TRENDMODE - Hilbert Transform Trend vs Cycle Mode'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtTrendMode200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesHtTrendMode200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtTrendMode200ResponseMetaSchema
>

export const GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ht_trendmode: Schema.String.annotate({
    description: 'ht_trendmode value',
    jsonSchemaExamples: ['0'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtTrendMode200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesHtTrendMode200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesHtTrendMode200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesHtTrendMode200ResponseSchema
>

export const GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ICHIMOKU - Ichimoku Kinkō Hyō'],
  }),
  conversion_line_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for generating the conversation line',
      jsonSchemaExamples: [9],
    }),
  base_line_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for generating the base line',
      jsonSchemaExamples: [26],
    }),
  leading_span_b_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for generating the leading span B line',
      jsonSchemaExamples: [52],
    }),
  lagging_span_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for generating the lagging span line',
      jsonSchemaExamples: [26],
    }),
  include_ahead_span_period: Schema.Boolean.annotate({
    description: 'Indicates whether to include ahead span period',
    jsonSchemaExamples: [true],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesIchimoku200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesIchimoku200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesIchimoku200ResponseMetaSchema
>

export const GetTimeSeriesIchimoku200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  tenkan_sen: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tenkan-sen value', jsonSchemaExamples: ['200.33'] }),
  ),
  kijun_sen: Schema.optionalKey(
    Schema.String.annotate({ description: 'Kijun-sen value', jsonSchemaExamples: ['201.42'] }),
  ),
  senkou_span_a: Schema.String.annotate({
    description: 'Senkou span A value',
    jsonSchemaExamples: ['201.49'],
  }),
  senkou_span_b: Schema.String.annotate({
    description: 'Senkou span B value',
    jsonSchemaExamples: ['200.35501'],
  }),
  chikou_span: Schema.optionalKey(
    Schema.String.annotate({ description: 'Chikou span value', jsonSchemaExamples: ['199.95499'] }),
  ),
})

export type GetTimeSeriesIchimoku200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesIchimoku200ResponseValuesInnerSchema
>

export const GetTimeSeriesIchimoku200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesIchimoku200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesIchimoku200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesIchimoku200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesIchimoku200ResponseSchema
>

export const GetIncomeStatement200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Symbol ticker of the instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the company',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of the instrument according to the ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where the instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Exchange timezone',
    jsonSchemaExamples: ['America/New_York'],
  }),
  period: Schema.String.annotate({
    description: 'Period of the income statement (Annual or Quarterly)',
    jsonSchemaExamples: ['Quarterly'],
  }),
}).annotate({ description: 'Meta information about the instrument' })

export type GetIncomeStatement200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetIncomeStatement200ResponseMetaSchema
>

export const GetIncomeStatement200ResponseSchema = Schema.Struct({
  meta: GetIncomeStatement200ResponseMetaSchema,
  income_statement: Schema.optionalKey(
    Schema.Array(IncomeStatementBlockSchema).annotate({ description: 'Income statement data' }),
  ),
})

export type GetIncomeStatement200ResponseSchema = Schema.Schema.Type<
  typeof GetIncomeStatement200ResponseSchema
>

export const GetIncomeStatementConsolidated200ResponseSchema = Schema.Struct({
  income_statement: Schema.optionalKey(
    Schema.Array(IncomeStatementItemSchema).annotate({ description: 'Income statement data' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
  ),
})

export type GetIncomeStatementConsolidated200ResponseSchema = Schema.Schema.Type<
  typeof GetIncomeStatementConsolidated200ResponseSchema
>

export const GetInsiderTransactions200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker symbol of instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the company',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of the instrument according to the ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['America/New_York'],
  }),
}).annotate({ description: 'Metadata about the instrument' })

export type GetInsiderTransactions200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetInsiderTransactions200ResponseMetaSchema
>

export const GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema = Schema.Struct({
  full_name: Schema.String.annotate({
    description:
      'Full name of an individual, including first name, middle name, last name, and suffix',
    jsonSchemaExamples: ['ADAMS KATHERINE L'],
  }),
  position: Schema.String.annotate({
    description: 'Job position of insider',
    jsonSchemaExamples: ['General Counsel'],
  }),
  date_reported: Schema.String.annotate({
    description: 'Date the transaction was reported',
    jsonSchemaExamples: ['2021-05-03'],
  }),
  is_direct: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` if direct, `false` if indirect',
      jsonSchemaExamples: [true],
    }),
  ),
  shares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'As per report the number of shares acquired or disposed of the transaction',
        jsonSchemaExamples: [17000],
      }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Represents the value of transaction, calculated as price multiplied by the volume',
        jsonSchemaExamples: [2257631],
      }),
  ),
  description: Schema.String.annotate({
    description: 'Exact price or price range of the transaction if available',
    jsonSchemaExamples: ['Sale at price 132.57 - 133.93 per share.'],
  }),
})

export type GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema = Schema.Schema.Type<
  typeof GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema
>

export const GetInsiderTransactions200ResponseSchema = Schema.Struct({
  meta: GetInsiderTransactions200ResponseMetaSchema,
  insider_transactions: Schema.Array(
    GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema,
  ).annotate({ description: 'List of insider transactions' }),
})

export type GetInsiderTransactions200ResponseSchema = Schema.Schema.Type<
  typeof GetInsiderTransactions200ResponseSchema
>

export const GetInstitutionalHolders200ResponseSchema = Schema.Struct({
  meta: GetFundHolders200ResponseMetaSchema,
  institutional_holders: Schema.Array(InstitutionalHolderItemSchema).annotate({
    description: 'List of institutional holders for the financial instrument',
  }),
})

export type GetInstitutionalHolders200ResponseSchema = Schema.Schema.Type<
  typeof GetInstitutionalHolders200ResponseSchema
>

export const GetInstrumentType200ResponseSchema = Schema.Struct({
  result: Schema.Array(Schema.String).annotate({
    description: 'List of instrument types available at Twelve Data API.',
    jsonSchemaExamples: [
      [
        'Agricultural Product',
        'American Depositary Receipt',
        'Bond',
        'Bond Fund',
        'Closed-end Fund',
        'Common Stock',
        'Depositary Receipt',
        'Digital Currency',
        'Energy Resource',
        'ETF',
        'Exchange-Traded Note',
        'Global Depositary Receipt',
        'Index',
        'Industrial Metal',
        'Limited Partnership',
        'Livestock',
        'Mutual Fund',
        'Physical Currency',
        'Precious Metal',
        'Preferred Stock',
        'REIT',
        'Right',
        'Structured Product',
        'Trust',
        'Unit',
        'Warrant',
      ],
    ],
  }),
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetInstrumentType200ResponseSchema = Schema.Schema.Type<
  typeof GetInstrumentType200ResponseSchema
>

export const GetIntervals200ResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.String).annotate({
    description: 'List of available intervals',
    jsonSchemaExamples: [
      [
        '1min',
        '5min',
        '15min',
        '30min',
        '45min',
        '1h',
        '2h',
        '4h',
        '8h',
        '1day',
        '1week',
        '1month',
      ],
    ],
  }),
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetIntervals200ResponseSchema = Schema.Schema.Type<typeof GetIntervals200ResponseSchema>

export const GetIpoCalendar200ResponseValueInnerSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker of the company',
    jsonSchemaExamples: ['DWACU'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the company',
    jsonSchemaExamples: ['Digital World Acquisition Corp.'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange name where the company is listed',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market Identifier Code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  price_range_low: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The lower bound of stock price range if available',
      jsonSchemaExamples: [10],
    }),
  ),
  price_range_high: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The upper bound of stock price range if available',
      jsonSchemaExamples: [10],
    }),
  ),
  offer_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Initial offer price if available',
      jsonSchemaExamples: [0],
    }),
  ),
  currency: Schema.String.annotate({
    description: 'Currency of the stock',
    jsonSchemaExamples: ['USD'],
  }),
  shares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of shares, if available', jsonSchemaExamples: [0] }),
  ),
})

export type GetIpoCalendar200ResponseValueInnerSchema = Schema.Schema.Type<
  typeof GetIpoCalendar200ResponseValueInnerSchema
>

export const GetTimeSeriesKama200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ["KAMA - Kaufman's Adaptive Moving Average"],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesKama200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKama200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKama200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesKama200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesKama200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKama200ResponseMetaSchema
>

export const GetTimeSeriesKama200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  kama: Schema.String.annotate({ description: 'Kama value', jsonSchemaExamples: ['201.06741'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesKama200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKama200ResponseValuesInnerSchema
>

export const GetTimeSeriesKama200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesKama200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesKama200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesKama200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKama200ResponseSchema
>

export const GetTimeSeriesKeltner200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['KELTNER - Keltner Channels'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [20] }),
  atr_time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculating the Average True Range',
      jsonSchemaExamples: [10],
    }),
  multiplier: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: "The factor used to adjust the indicator's sensitivity",
      jsonSchemaExamples: [2],
    }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  ma_type: Schema.String.annotate({
    description: 'The type of moving average used',
    jsonSchemaExamples: ['SMA'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesKeltner200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKeltner200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKeltner200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesKeltner200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesKeltner200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKeltner200ResponseMetaSchema
>

export const GetTimeSeriesKeltner200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  upper_line: Schema.String.annotate({
    description: 'Upper line value',
    jsonSchemaExamples: ['202.25298'],
  }),
  middle_line: Schema.String.annotate({
    description: 'Middle line value',
    jsonSchemaExamples: ['201.80985'],
  }),
  lower_line: Schema.String.annotate({
    description: 'Lower line value',
    jsonSchemaExamples: ['201.36672'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesKeltner200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKeltner200ResponseValuesInnerSchema
>

export const GetTimeSeriesKeltner200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesKeltner200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesKeltner200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesKeltner200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKeltner200ResponseSchema
>

export const GetKeyExecutives200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker symbol of instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the company',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency code in which the instrument is denominated',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['America/New_York'],
  }),
}).annotate({ description: 'Meta information about the instrument' })

export type GetKeyExecutives200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetKeyExecutives200ResponseMetaSchema
>

export const GetKeyExecutives200ResponseKeyExecutivesInnerSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Full name of an executive, including first name, middle name, last name, and suffix',
    jsonSchemaExamples: ['Mr. Timothy D. Cook'],
  }),
  title: Schema.String.annotate({
    description: 'Refers to job title',
    jsonSchemaExamples: ['CEO & Director'],
  }),
  age: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Current age of an executive if available',
        jsonSchemaExamples: [59],
      }),
  ),
  year_born: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Year of birth of an executive if available',
        jsonSchemaExamples: [1961],
      }),
  ),
  pay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Total salary of an executive if available',
        jsonSchemaExamples: [14769259],
      }),
  ),
})

export type GetKeyExecutives200ResponseKeyExecutivesInnerSchema = Schema.Schema.Type<
  typeof GetKeyExecutives200ResponseKeyExecutivesInnerSchema
>

export const GetKeyExecutives200ResponseSchema = Schema.Struct({
  meta: GetKeyExecutives200ResponseMetaSchema,
  key_executives: Schema.optionalKey(
    Schema.Array(GetKeyExecutives200ResponseKeyExecutivesInnerSchema).annotate({
      description: 'List of key executives',
    }),
  ),
})

export type GetKeyExecutives200ResponseSchema = Schema.Schema.Type<
  typeof GetKeyExecutives200ResponseSchema
>

export const GetTimeSeriesKst200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['KST - Know Sure Thing'],
  }),
  roc_period_1: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the first Rate of Change calculation',
      jsonSchemaExamples: [10],
    }),
  roc_period_2: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the second Rate of Change calculation',
      jsonSchemaExamples: [15],
    }),
  roc_period_3: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the third Rate of Change calculation',
      jsonSchemaExamples: [20],
    }),
  roc_period_4: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the forth Rate of Change calculation',
      jsonSchemaExamples: [30],
    }),
  sma_period_1: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the first Simple Moving Average',
      jsonSchemaExamples: [10],
    }),
  sma_period_2: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the second Simple Moving Average',
      jsonSchemaExamples: [10],
    }),
  sma_period_3: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the third Simple Moving Average',
      jsonSchemaExamples: [10],
    }),
  sma_period_4: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the forth Simple Moving Average',
      jsonSchemaExamples: [15],
    }),
  signal_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for generating the signal line',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesKst200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKst200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKst200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesKst200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesKst200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKst200ResponseMetaSchema
>

export const GetTimeSeriesKst200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  kst: Schema.String.annotate({ description: 'KST value', jsonSchemaExamples: ['-4.58644'] }),
  kst_signal: Schema.String.annotate({
    description: 'KST signal value',
    jsonSchemaExamples: ['-2.05236'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesKst200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKst200ResponseValuesInnerSchema
>

export const GetTimeSeriesKst200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesKst200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesKst200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesKst200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesKst200ResponseSchema
>

export const GetLastChanges200ResponsePaginationSchema = Schema.Struct({
  current_page: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Current page number', jsonSchemaExamples: [1] }),
  per_page: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Records per page', jsonSchemaExamples: [30] }),
}).annotate({ description: 'Pagination information' })

export type GetLastChanges200ResponsePaginationSchema = Schema.Schema.Type<
  typeof GetLastChanges200ResponsePaginationSchema
>

export const GetLastChanges200ResponseSchema = Schema.Struct({
  pagination: GetLastChanges200ResponsePaginationSchema,
  data: Schema.Array(LastChangeResponseItemSchema).annotate({
    description: 'Data contains the list of last changes',
  }),
})

export type GetLastChanges200ResponseSchema = Schema.Schema.Type<
  typeof GetLastChanges200ResponseSchema
>

export const GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['LINEARREG - Linear Regression'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearReg200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesLinearReg200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearReg200ResponseMetaSchema
>

export const GetTimeSeriesLinearReg200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  linearreg: Schema.String.annotate({
    description: 'linearreg value',
    jsonSchemaExamples: ['200.79327'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesLinearReg200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearReg200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearReg200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesLinearReg200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesLinearReg200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesLinearReg200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearReg200ResponseSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['LINEARREGANGLE - Linear Regression Angle'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesLinearRegAngle200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegAngle200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  linearregangle: Schema.String.annotate({
    description: 'Linear regression angle value',
    jsonSchemaExamples: ['-8.79357'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesLinearRegAngle200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesLinearRegAngle200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegAngle200ResponseSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['LINEARREGINTERCEPT - Linear Regression Intercept'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesLinearRegIntercept200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegIntercept200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  linearregintercept: Schema.String.annotate({
    description: 'Linear Regression Intercept value',
    jsonSchemaExamples: ['202.03082'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesLinearRegIntercept200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesLinearRegIntercept200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegIntercept200ResponseSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['LINEARREGSLOPE - Linear Regression Slope'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesLinearRegSlope200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegSlope200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  linearregslope: Schema.String.annotate({
    description: 'linearregslope value',
    jsonSchemaExamples: ['-0.15469'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesLinearRegSlope200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesLinearRegSlope200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLinearRegSlope200ResponseSchema
>

export const GetTimeSeriesLn200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['LN - Natural Logarithm to the base of constant e'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesLn200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLn200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLn200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesLn200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesLn200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLn200ResponseMetaSchema
>

export const GetTimeSeriesLn200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ln: Schema.String.annotate({
    description: 'Natural logarithm value',
    jsonSchemaExamples: ['5.30355'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesLn200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLn200ResponseValuesInnerSchema
>

export const GetTimeSeriesLn200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesLn200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesLn200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesLn200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLn200ResponseSchema
>

export const GetTimeSeriesLog10200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['LOG10 - Logarithm to base 10'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesLog10200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLog10200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLog10200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesLog10200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesLog10200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLog10200ResponseMetaSchema
>

export const GetTimeSeriesLog10200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  log10: Schema.String.annotate({ description: 'Log10 value', jsonSchemaExamples: ['2.3033'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesLog10200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLog10200ResponseValuesInnerSchema
>

export const GetTimeSeriesLog10200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesLog10200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesLog10200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesLog10200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesLog10200ResponseSchema
>

export const GetLogo200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'The ticker symbol of an instrument',
    jsonSchemaExamples: ['BTC/USD'],
  }),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The exchange where the instrument is traded (for `crypto` only)',
      jsonSchemaExamples: ['Coinbase Pro'],
    }),
  ),
}).annotate({ description: 'Meta information about the instrument' })

export type GetLogo200ResponseMetaSchema = Schema.Schema.Type<typeof GetLogo200ResponseMetaSchema>

export const GetLogo200ResponseSchema = Schema.Struct({
  meta: GetLogo200ResponseMetaSchema,
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to download the logo (for stocks only)',
      jsonSchemaExamples: ['https://api.twelvedata.com/logo/apple.com'],
    }),
  ),
  logo_base: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to download the base currency logo (for `forex` and `crypto` only)',
      jsonSchemaExamples: ['https://logo.twelvedata.com/crypto/btc.png'],
    }),
  ),
  logo_quote: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to download the quote currency logo (for `forex` and `crypto` only)',
      jsonSchemaExamples: ['https://logo.twelvedata.com/crypto/usd.png'],
    }),
  ),
})

export type GetLogo200ResponseSchema = Schema.Schema.Type<typeof GetLogo200ResponseSchema>

export const GetTimeSeriesMa200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MA - Moving Average'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
  ma_type: Schema.String.annotate({
    description: 'The type of moving average used',
    jsonSchemaExamples: ['SMA'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMa200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMa200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMa200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMa200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMa200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMa200ResponseMetaSchema
>

export const GetTimeSeriesMa200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ma: Schema.String.annotate({ description: 'MA value', jsonSchemaExamples: ['201.41205'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMa200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMa200ResponseValuesInnerSchema
>

export const GetTimeSeriesMa200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMa200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMa200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMa200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMa200ResponseSchema
>

export const GetTimeSeriesMacd200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MACD - Moving Average Convergence Divergence'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  fast_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Fast period value', jsonSchemaExamples: [12] }),
  slow_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Slow period value', jsonSchemaExamples: [26] }),
  signal_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Signal period value', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMacd200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacd200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacd200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMacd200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMacd200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacd200ResponseMetaSchema
>

export const GetTimeSeriesMacd200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  macd: Schema.String.annotate({ description: 'MACD value', jsonSchemaExamples: ['-0.3998'] }),
  macd_signal: Schema.String.annotate({
    description: 'MACD signal line value',
    jsonSchemaExamples: ['-0.25279'],
  }),
  macd_hist: Schema.String.annotate({
    description: 'MACD histogram value',
    jsonSchemaExamples: ['-0.147'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMacd200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacd200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacd200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMacd200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMacd200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMacd200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacd200ResponseSchema
>

export const GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MACD_SLOPE - Moving Average Convergence Divergence Regression Slope'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  fast_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The shorter time period for calculation', jsonSchemaExamples: [12] }),
  slow_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The longer time period for calculation', jsonSchemaExamples: [26] }),
  signal_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for generating the signal line',
      jsonSchemaExamples: [9],
    }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacdSlope200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMacdSlope200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacdSlope200ResponseMetaSchema
>

export const GetTimeSeriesMacdSlope200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  macd_slope: Schema.String.annotate({
    description: 'MACD slope value',
    jsonSchemaExamples: ['0.13358'],
  }),
  macd_signal_slope: Schema.String.annotate({
    description: 'MACD signal slope value',
    jsonSchemaExamples: ['0.05345'],
  }),
  macd_hist_slope: Schema.String.annotate({
    description: 'MACD histogram slope value',
    jsonSchemaExamples: ['0.08013'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMacdSlope200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacdSlope200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacdSlope200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMacdSlope200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMacdSlope200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMacdSlope200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacdSlope200ResponseSchema
>

export const GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MACDEXT - Moving Average Convergence Divergence Extended'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  fast_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The shorter time period for calculation', jsonSchemaExamples: [12] }),
  fast_ma_type: Schema.String.annotate({
    description: 'The type of fast moving average used in the calculation',
    jsonSchemaExamples: ['SMA'],
  }),
  slow_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The longer time period for calculation', jsonSchemaExamples: [26] }),
  slow_ma_type: Schema.String.annotate({
    description: 'The type of slow moving average used in the calculation',
    jsonSchemaExamples: ['SMA'],
  }),
  signal_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for generating the signal line',
      jsonSchemaExamples: [9],
    }),
  signal_ma_type: Schema.String.annotate({
    description: 'The type of moving average used for generating the signal line',
    jsonSchemaExamples: ['SMA'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacdExt200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMacdExt200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacdExt200ResponseMetaSchema
>

export const GetTimeSeriesMacdExt200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  macd: Schema.String.annotate({ description: 'MACD value', jsonSchemaExamples: ['-0.54508'] }),
  macd_signal: Schema.String.annotate({
    description: 'MACD signal line value',
    jsonSchemaExamples: ['-0.25615'],
  }),
  macd_hist: Schema.String.annotate({
    description: 'MACD histogram value',
    jsonSchemaExamples: ['-0.28894'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMacdExt200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacdExt200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacdExt200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMacdExt200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMacdExt200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMacdExt200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMacdExt200ResponseSchema
>

export const GetTimeSeriesMama200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MAMA - MESA Adaptive Moving Average'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  fast_limit: Schema.Number.annotate({
    description: 'The limit for the fast moving average',
    jsonSchemaExamples: [0.5],
  }),
  slow_limit: Schema.Number.annotate({
    description: 'The limit for the slow moving average',
    jsonSchemaExamples: [0.05],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMama200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMama200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMama200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMama200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMama200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMama200ResponseMetaSchema
>

export const GetTimeSeriesMama200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  mama: Schema.String.annotate({ description: 'MAMA value', jsonSchemaExamples: ['201.38887'] }),
  fama: Schema.String.annotate({ description: 'FAMA value', jsonSchemaExamples: ['202.05517'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMama200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMama200ResponseValuesInnerSchema
>

export const GetTimeSeriesMama200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMama200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMama200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMama200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMama200ResponseSchema
>

export const GetMarketCap200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker of the company',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the company',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency in which instrument is traded by ISO 4217 standard',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange name where the company is listed',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market Identifier Code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Exchange timezone',
    jsonSchemaExamples: ['America/New_York'],
  }),
}).annotate({ description: 'Meta information about the company' })

export type GetMarketCap200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetMarketCap200ResponseMetaSchema
>

export const GetMarketCap200ResponseMarketCapInnerSchema = Schema.Struct({
  date: Schema.String.annotate({
    description: 'Market capitalization date',
    jsonSchemaExamples: ['2025-07-14'],
  }),
  value: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Market capitalization value', jsonSchemaExamples: [3115906555944] }),
})

export type GetMarketCap200ResponseMarketCapInnerSchema = Schema.Schema.Type<
  typeof GetMarketCap200ResponseMarketCapInnerSchema
>

export const GetMarketCap200ResponseSchema = Schema.Struct({
  meta: GetMarketCap200ResponseMetaSchema,
  market_cap: Schema.Array(GetMarketCap200ResponseMarketCapInnerSchema).annotate({
    description: 'Market capitalization values',
    jsonSchemaExamples: [
      [
        { date: '2025-07-14', value: 3115906555944 },
        { date: '2025-07-11', value: 3153843487457 },
        { date: '2025-07-10', value: 3172513237217 },
      ],
    ],
  }),
})

export type GetMarketCap200ResponseSchema = Schema.Schema.Type<typeof GetMarketCap200ResponseSchema>

export const GetTimeSeriesMax200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MAX - Highest value over period'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMax200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMax200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMax200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMax200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMax200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMax200ResponseMetaSchema
>

export const GetTimeSeriesMax200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  max: Schema.String.annotate({ description: 'Max value', jsonSchemaExamples: ['202.05'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMax200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMax200ResponseValuesInnerSchema
>

export const GetTimeSeriesMax200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMax200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMax200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMax200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMax200ResponseSchema
>

export const GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MAXINDEX - Index of highest value over period'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMaxIndex200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMaxIndex200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMaxIndex200ResponseMetaSchema
>

export const GetTimeSeriesMaxIndex200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  maxidx: Schema.String.annotate({ description: 'maxidx value', jsonSchemaExamples: ['491'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMaxIndex200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMaxIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMaxIndex200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMaxIndex200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMaxIndex200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMaxIndex200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMaxIndex200ResponseSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MCGINLEY_DYNAMIC - McGinley Dynamic'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [14] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  mcginley_dynamic: Schema.String.annotate({
    description: 'McGinley Dynamic value',
    jsonSchemaExamples: ['201.93983'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMcGinleyDynamic200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseSchema
>

export const GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MEDPRICE - Median Price'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMedPrice200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMedPrice200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMedPrice200ResponseMetaSchema
>

export const GetTimeSeriesMedPrice200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  medprice: Schema.String.annotate({
    description: 'Medprice value',
    jsonSchemaExamples: ['201.05399'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMedPrice200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMedPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesMedPrice200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMedPrice200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMedPrice200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMedPrice200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMedPrice200ResponseSchema
>

export const GetTimeSeriesMfi200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MFI - Money Flow Index'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [14] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMfi200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMfi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMfi200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMfi200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMfi200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMfi200ResponseMetaSchema
>

export const GetTimeSeriesMfi200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  mfi: Schema.String.annotate({ description: 'MFI value', jsonSchemaExamples: ['22.68525'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMfi200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMfi200ResponseValuesInnerSchema
>

export const GetTimeSeriesMfi200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMfi200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMfi200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMfi200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMfi200ResponseSchema
>

export const GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MIDPOINT - MidPoint over period'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMidPoint200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMidPoint200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMidPoint200ResponseMetaSchema
>

export const GetTimeSeriesMidPoint200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  midpoint: Schema.String.annotate({
    description: 'Midpoint value',
    jsonSchemaExamples: ['201.4925'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMidPoint200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMidPoint200ResponseValuesInnerSchema
>

export const GetTimeSeriesMidPoint200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMidPoint200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMidPoint200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMidPoint200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMidPoint200ResponseSchema
>

export const GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MIDPRICE - Midpoint Price over period'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMidPrice200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMidPrice200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMidPrice200ResponseMetaSchema
>

export const GetTimeSeriesMidPrice200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  midprice: Schema.String.annotate({
    description: 'Midprice value',
    jsonSchemaExamples: ['201.535'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMidPrice200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMidPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesMidPrice200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMidPrice200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMidPrice200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMidPrice200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMidPrice200ResponseSchema
>

export const GetTimeSeriesMin200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MIN - Lowest value over period'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMin200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMin200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMin200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMin200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMin200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMin200ResponseMetaSchema
>

export const GetTimeSeriesMin200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  min: Schema.String.annotate({ description: 'Min value', jsonSchemaExamples: ['200.935'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMin200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMin200ResponseValuesInnerSchema
>

export const GetTimeSeriesMin200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMin200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMin200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMin200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMin200ResponseSchema
>

export const GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MININDEX - Index of lowest value over period'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinIndex200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMinIndex200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinIndex200ResponseMetaSchema
>

export const GetTimeSeriesMinIndex200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  minidx: Schema.String.annotate({
    description: 'Index of lowest value over period',
    jsonSchemaExamples: ['498'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMinIndex200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinIndex200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMinIndex200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMinIndex200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMinIndex200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinIndex200ResponseSchema
>

export const GetTimeSeriesMinMax200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MINMAX - Lowest and highest values over period'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMinMax200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinMax200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinMax200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMinMax200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMinMax200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinMax200ResponseMetaSchema
>

export const GetTimeSeriesMinMax200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  min: Schema.String.annotate({ description: 'Min value', jsonSchemaExamples: ['200.935'] }),
  max: Schema.String.annotate({ description: 'Max value', jsonSchemaExamples: ['202.05'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMinMax200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinMax200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinMax200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMinMax200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMinMax200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMinMax200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinMax200ResponseSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MINMAXINDEX - Indexes of lowest and highest values over period'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMinMaxIndex200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinMaxIndex200ResponseMetaSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  minidx: Schema.String.annotate({
    description: 'Index of the lowest value over the specified period',
    jsonSchemaExamples: ['498'],
  }),
  maxidx: Schema.String.annotate({
    description: 'Index of the highest value over the specified period',
    jsonSchemaExamples: ['491'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMinMaxIndex200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMinMaxIndex200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinMaxIndex200ResponseSchema
>

export const GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MINUS_DI - Minus Directional Indicator'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinusDI200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMinusDI200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinusDI200ResponseMetaSchema
>

export const GetTimeSeriesMinusDI200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  minus_di: Schema.String.annotate({
    description: 'Minus_di value',
    jsonSchemaExamples: ['46.60579'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMinusDI200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinusDI200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinusDI200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMinusDI200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMinusDI200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMinusDI200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinusDI200ResponseSchema
>

export const GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MINUS_DM - Minus Directional Movement'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinusDM200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMinusDM200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinusDM200ResponseMetaSchema
>

export const GetTimeSeriesMinusDM200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  minus_dm: Schema.String.annotate({
    description: 'Minus Directional Movement value',
    jsonSchemaExamples: ['0.96291'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMinusDM200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinusDM200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinusDM200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMinusDM200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMinusDM200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMinusDM200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMinusDM200ResponseSchema
>

export const GetTimeSeriesMom200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MOM - Momentum'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMom200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMom200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMom200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMom200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMom200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMom200ResponseMetaSchema
>

export const GetTimeSeriesMom200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  mom: Schema.String.annotate({ description: 'Mom value', jsonSchemaExamples: ['-1.14'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMom200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMom200ResponseValuesInnerSchema
>

export const GetTimeSeriesMom200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMom200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMom200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMom200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMom200ResponseSchema
>

export const GetMoneyMarketFundsList200ResponseSchema = Schema.Struct({
  data: Schema.Array(MoneyMarketFundsListResponseListItemSchema).annotate({
    description: 'List of money market funds',
  }),
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total number of matching funds', jsonSchemaExamples: [168] }),
  page: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Current page number', jsonSchemaExamples: [1] }),
  page_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of records per page', jsonSchemaExamples: [100] }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetMoneyMarketFundsList200ResponseSchema = Schema.Schema.Type<
  typeof GetMoneyMarketFundsList200ResponseSchema
>

export const GetMoneyMarketFundsWorld200ResponseSchema = Schema.Struct({
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
  money_market_fund: MoneyMarketFundsWorldResponseItemSchema,
})

export type GetMoneyMarketFundsWorld200ResponseSchema = Schema.Schema.Type<
  typeof GetMoneyMarketFundsWorld200ResponseSchema
>

export const GetTimeSeriesMult200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['MULT - Arithmetic Multiply'],
  }),
  series_type_1: Schema.String.annotate({
    description: 'Specifies the first price data type',
    jsonSchemaExamples: ['open'],
  }),
  series_type_2: Schema.String.annotate({
    description: 'Specifies the second price data type',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesMult200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMult200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMult200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesMult200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesMult200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMult200ResponseMetaSchema
>

export const GetTimeSeriesMult200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  mult: Schema.String.annotate({ description: 'Mult value', jsonSchemaExamples: ['40422.66609'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesMult200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMult200ResponseValuesInnerSchema
>

export const GetTimeSeriesMult200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesMult200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesMult200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesMult200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesMult200ResponseSchema
>

export const GetMutualFundsFamily200ResponseSchema = Schema.Struct({
  result: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description: 'List of fund families by country',
    jsonSchemaExamples: [
      {
        India: ['Aberdeen Standard Fund Managers Limited', 'Aditya Birla Sun Life AMC Ltd'],
        'United States': ['Aegon Asset Management UK PLC', 'Ampega Investment GmbH', 'Aviva SpA'],
      },
    ],
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetMutualFundsFamily200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsFamily200ResponseSchema
>

export const GetMutualFundsList200ResponseResultSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total number of matching funds', jsonSchemaExamples: [1000] }),
  list: Schema.Array(MutualFundsListResponseListItemSchema).annotate({
    description: 'List of mutual funds',
  }),
}).annotate({ description: 'Response result' })

export type GetMutualFundsList200ResponseResultSchema = Schema.Schema.Type<
  typeof GetMutualFundsList200ResponseResultSchema
>

export const GetMutualFundsList200ResponseSchema = Schema.Struct({
  result: Schema.optionalKey(GetMutualFundsList200ResponseResultSchema),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetMutualFundsList200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsList200ResponseSchema
>

export const GetMutualFundsType200ResponseSchema = Schema.Struct({
  result: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description: 'List of fund types by country',
    jsonSchemaExamples: [
      {
        Singapore: [
          'Property - Indirect Asia',
          'Sector Equity Water',
          'SGD Bond',
          'Singapore Equity',
          'Taiwan Large-Cap Equity',
        ],
        'United States': [
          'Asia-Pacific ex-Japan Equity',
          'EUR Flexible Allocation - Global',
          'Euro Short Bond PP',
          'Large Blend',
          'Other Allocation',
        ],
      },
    ],
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetMutualFundsType200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsType200ResponseSchema
>

export const GetMutualFundsWorld200ResponseMutualFundSummarySchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'All available fund types segmented by country',
      jsonSchemaExamples: ['0P0001LCQ3'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fund name',
      jsonSchemaExamples: ['JNL Small Cap Index Fund (I)'],
    }),
  ),
  fund_family: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Investment company that manages the fund',
      jsonSchemaExamples: ['Jackson National'],
    }),
  ),
  fund_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the fund',
      jsonSchemaExamples: ['Small Blend'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency of fund price', jsonSchemaExamples: ['USD'] }),
  ),
  share_class_inception_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from which the fund started operations and the returns are calculated',
      jsonSchemaExamples: ['2021-04-26'],
    }),
  ),
  ytd_return: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of profit of the fund since the first trading day of the current calendar year',
      jsonSchemaExamples: [-0.02986],
    }),
  ),
  expense_ratio_net: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
      jsonSchemaExamples: [0.001],
    }),
  ),
  yield: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Income returned to its investors through interest and dividends generated by the fund's investments",
      jsonSchemaExamples: [0],
    }),
  ),
  nav: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net Asset Value: fund value minus liabilities',
      jsonSchemaExamples: [10.09],
    }),
  ),
  min_investment: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Investment minimum', jsonSchemaExamples: [0] }),
  ),
  turnover_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage rate at which mutual fund replaces its holdings on investment every year',
      jsonSchemaExamples: [0.32],
    }),
  ),
  net_assets: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Total assets of a fund minus its total liabilities',
        jsonSchemaExamples: [2400762112],
      }),
  ),
  overview: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the fund',
      jsonSchemaExamples: [
        'The fund invests, normally, at least 80% of its assets in the stocks...',
      ],
    }),
  ),
  people: Schema.optionalKey(
    Schema.Array(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema).annotate({
      description: 'Information about the fund’s managers',
    }),
  ),
}).annotate({ description: 'A brief summary of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundSummarySchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundSummarySchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceSchema = Schema.Struct({
  trailing_returns: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema,
    ).annotate({ description: 'Trailing returns of the fund' }),
  ),
  annual_total_returns: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema,
    ).annotate({ description: 'Annual total returns of the fund' }),
  ),
  quarterly_total_returns: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema,
    ).annotate({ description: 'Quarterly total returns of the fund' }),
  ),
  load_adjusted_return: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema,
    ).annotate({ description: 'Load adjusted return of the fund' }),
  ),
}).annotate({ description: 'Detailed performance of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRiskSchema = Schema.Struct({
  volatility_measures: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema,
    ).annotate({ description: 'Volatility statistics of the fund' }),
  ),
  valuation_metrics: Schema.optionalKey(
    GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
  ),
}).annotate({ description: 'Risk metrics of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundRiskSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRatingsSchema = Schema.Struct({
  performance_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Performance rating from 0 to 5', jsonSchemaExamples: [2] }),
  ),
  risk_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Risk rating from 0 to 5', jsonSchemaExamples: [4] }),
  ),
  return_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Return rating from 0 to 5', jsonSchemaExamples: [0] }),
  ),
}).annotate({ description: 'Ratings of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundRatingsSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundRatingsSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionSchema = Schema.Struct({
  major_market_sectors: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema,
    ).annotate({
      description:
        'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
    }),
  ),
  asset_allocation: Schema.optionalKey(
    GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
  ),
  top_holdings: Schema.optionalKey(
    Schema.Array(
      GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema,
    ).annotate({
      description:
        'Top holdings of the fund with their respective weights in the overall portfolio composition',
    }),
  ),
  bond_breakdown: Schema.optionalKey(
    GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
  ),
}).annotate({ description: 'Composition of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundCompositionSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema = Schema.Struct({
  expenses: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema),
  minimums: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema),
  pricing: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema),
  brokerages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of brokerages where mutual fund can be purchased',
      jsonSchemaExamples: [[]],
    }),
  ),
}).annotate({ description: 'Purchase information of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema
>

export const GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
        jsonSchemaExamples: [22],
      }),
  ),
  corporate_esg_pillars: Schema.optionalKey(
    GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
  ),
  sustainable_investment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
      jsonSchemaExamples: [false],
    }),
  ),
  corporate_aum: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of AUM used to calculate sustainability score',
      jsonSchemaExamples: [0.99486],
    }),
  ),
}).annotate({ description: 'Sustainability information of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema
>

export const GetMutualFundsWorld200ResponseMutualFundSchema = Schema.Struct({
  summary: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundSummarySchema),
  performance: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundPerformanceSchema),
  risk: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundRiskSchema),
  ratings: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundRatingsSchema),
  composition: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundCompositionSchema),
  purchase_info: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema),
  sustainability: Schema.optionalKey(GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema),
}).annotate({ description: 'Mutual fund information' })

export type GetMutualFundsWorld200ResponseMutualFundSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseMutualFundSchema
>

export const GetMutualFundsWorld200ResponseSchema = Schema.Struct({
  mutual_fund: GetMutualFundsWorld200ResponseMutualFundSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetMutualFundsWorld200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorld200ResponseSchema
>

export const GetMutualFundsWorldComposition200ResponseMutualFundSchema = Schema.Struct({
  composition: Schema.optionalKey(ResponseMutualFundWorldCompositionSchema),
}).annotate({ description: 'Mutual fund information' })

export type GetMutualFundsWorldComposition200ResponseMutualFundSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldComposition200ResponseMutualFundSchema
>

export const GetMutualFundsWorldComposition200ResponseSchema = Schema.Struct({
  mutual_fund: GetMutualFundsWorldComposition200ResponseMutualFundSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetMutualFundsWorldComposition200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldComposition200ResponseSchema
>

export const GetMutualFundsWorldPerformance200ResponseMutualFundSchema = Schema.Struct({
  performance: Schema.optionalKey(ResponseMutualFundWorldPerformanceSchema),
}).annotate({ description: 'Mutual fund information' })

export type GetMutualFundsWorldPerformance200ResponseMutualFundSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldPerformance200ResponseMutualFundSchema
>

export const GetMutualFundsWorldPerformance200ResponseSchema = Schema.Struct({
  mutual_fund: GetMutualFundsWorldPerformance200ResponseMutualFundSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetMutualFundsWorldPerformance200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldPerformance200ResponseSchema
>

export const GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema = Schema.Struct({
  purchase_info: Schema.optionalKey(ResponseMutualFundWorldPurchaseInfoSchema),
}).annotate({ description: 'Mutual fund information' })

export type GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema
>

export const GetMutualFundsWorldPurchaseInfo200ResponseSchema = Schema.Struct({
  mutual_fund: GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetMutualFundsWorldPurchaseInfo200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldPurchaseInfo200ResponseSchema
>

export const GetMutualFundsWorldRatings200ResponseMutualFundSchema = Schema.Struct({
  ratings: Schema.optionalKey(ResponseMutualFundWorldRatingsSchema),
}).annotate({ description: 'Mutual fund information' })

export type GetMutualFundsWorldRatings200ResponseMutualFundSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldRatings200ResponseMutualFundSchema
>

export const GetMutualFundsWorldRatings200ResponseSchema = Schema.Struct({
  mutual_fund: GetMutualFundsWorldRatings200ResponseMutualFundSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetMutualFundsWorldRatings200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldRatings200ResponseSchema
>

export const GetMutualFundsWorldRisk200ResponseMutualFundSchema = Schema.Struct({
  risk: Schema.optionalKey(ResponseMutualFundWorldRiskSchema),
}).annotate({ description: 'Mutual fund information' })

export type GetMutualFundsWorldRisk200ResponseMutualFundSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldRisk200ResponseMutualFundSchema
>

export const GetMutualFundsWorldRisk200ResponseSchema = Schema.Struct({
  mutual_fund: GetMutualFundsWorldRisk200ResponseMutualFundSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetMutualFundsWorldRisk200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldRisk200ResponseSchema
>

export const GetMutualFundsWorldSummary200ResponseMutualFundSchema = Schema.Struct({
  summary: Schema.optionalKey(ResponseMutualFundWorldSummarySchema),
}).annotate({ description: 'Mutual fund information' })

export type GetMutualFundsWorldSummary200ResponseMutualFundSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldSummary200ResponseMutualFundSchema
>

export const GetMutualFundsWorldSummary200ResponseSchema = Schema.Struct({
  mutual_fund: GetMutualFundsWorldSummary200ResponseMutualFundSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetMutualFundsWorldSummary200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldSummary200ResponseSchema
>

export const GetMutualFundsWorldSustainability200ResponseMutualFundSchema = Schema.Struct({
  sustainability: Schema.optionalKey(ResponseMutualFundWorldSustainabilitySchema),
}).annotate({ description: 'Mutual fund information' })

export type GetMutualFundsWorldSustainability200ResponseMutualFundSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldSustainability200ResponseMutualFundSchema
>

export const GetMutualFundsWorldSustainability200ResponseSchema = Schema.Struct({
  mutual_fund: GetMutualFundsWorldSustainability200ResponseMutualFundSchema,
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetMutualFundsWorldSustainability200ResponseSchema = Schema.Schema.Type<
  typeof GetMutualFundsWorldSustainability200ResponseSchema
>

export const GetTimeSeriesNatr200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['NATR - Normalized Average True Range'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [14],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesNatr200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesNatr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesNatr200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesNatr200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesNatr200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesNatr200ResponseMetaSchema
>

export const GetTimeSeriesNatr200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  natr: Schema.String.annotate({ description: 'natr value', jsonSchemaExamples: ['0.09862'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesNatr200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesNatr200ResponseValuesInnerSchema
>

export const GetTimeSeriesNatr200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesNatr200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesNatr200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesNatr200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesNatr200ResponseSchema
>

export const GetTimeSeriesObv200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['OBV - On Balance Volume'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesObv200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesObv200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesObv200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesObv200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesObv200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesObv200ResponseMetaSchema
>

export const GetTimeSeriesObv200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  obv: Schema.String.annotate({ description: 'obv value', jsonSchemaExamples: ['540374.0'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesObv200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesObv200ResponseValuesInnerSchema
>

export const GetTimeSeriesObv200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesObv200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesObv200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesObv200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesObv200ResponseSchema
>

export const GetTimeSeriesPercentB200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['PERCENT_B - %B Indicator'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [20],
    }),
  sd: Schema.Number.annotate({
    description: 'The standard deviation applied in the calculation',
    jsonSchemaExamples: [2],
  }),
  ma_type: Schema.String.annotate({
    description: 'The type of moving average used',
    jsonSchemaExamples: ['SMA'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesPercentB200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPercentB200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPercentB200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesPercentB200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesPercentB200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPercentB200ResponseMetaSchema
>

export const GetTimeSeriesPercentB200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  percent_b: Schema.String.annotate({
    description: 'Percent_b value',
    jsonSchemaExamples: ['0.11981'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesPercentB200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPercentB200ResponseValuesInnerSchema
>

export const GetTimeSeriesPercentB200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesPercentB200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesPercentB200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesPercentB200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPercentB200ResponseSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['PIVOT_POINTS_HL - Pivot Points (High/Low)'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [10],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesPivotPointsHL200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPivotPointsHL200ResponseMetaSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  pivot_point_h: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: '`1` if it is a high pivot point, otherwise `0`',
      jsonSchemaExamples: [1],
    }),
  pivot_point_l: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: '`1` if it is a low pivot point, otherwise `0`',
      jsonSchemaExamples: [0],
    }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesPivotPointsHL200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesPivotPointsHL200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPivotPointsHL200ResponseSchema
>

export const GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['PLUS_DI - Plus Directional Indicator'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPlusDI200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesPlusDI200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPlusDI200ResponseMetaSchema
>

export const GetTimeSeriesPlusDI200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  plus_di: Schema.String.annotate({
    description: 'plus_di value',
    jsonSchemaExamples: ['7.69578'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesPlusDI200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPlusDI200ResponseValuesInnerSchema
>

export const GetTimeSeriesPlusDI200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesPlusDI200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesPlusDI200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesPlusDI200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPlusDI200ResponseSchema
>

export const GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['PLUS_DM - Plus Directional Movement'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPlusDM200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesPlusDM200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPlusDM200ResponseMetaSchema
>

export const GetTimeSeriesPlusDM200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  plus_dm: Schema.String.annotate({ description: 'plus_dm value', jsonSchemaExamples: ['0.159'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesPlusDM200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPlusDM200ResponseValuesInnerSchema
>

export const GetTimeSeriesPlusDM200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesPlusDM200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesPlusDM200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesPlusDM200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPlusDM200ResponseSchema
>

export const GetTimeSeriesPpo200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['PPO - Percentage Price Oscillator'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  fast_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The shorter time period for calculation', jsonSchemaExamples: [12] }),
  slow_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The longer time period for calculation', jsonSchemaExamples: [26] }),
  ma_type: Schema.String.annotate({
    description: 'The type of moving average used',
    jsonSchemaExamples: ['SMA'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesPpo200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPpo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPpo200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesPpo200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesPpo200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPpo200ResponseMetaSchema
>

export const GetTimeSeriesPpo200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ppo: Schema.String.annotate({ description: 'PPO value', jsonSchemaExamples: ['-0.2696'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesPpo200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPpo200ResponseValuesInnerSchema
>

export const GetTimeSeriesPpo200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesPpo200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesPpo200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesPpo200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesPpo200ResponseSchema
>

export const PressReleasesListParameters200ResponseSchema = Schema.Struct({
  press_releases: Schema.Array(PressReleaseSchema).annotate({
    description: 'List of press releases',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
  pagination: PressReleasePaginationSchema,
})

export type PressReleasesListParameters200ResponseSchema = Schema.Schema.Type<
  typeof PressReleasesListParameters200ResponseSchema
>

export const GetPrice200ResponseSchema = Schema.Struct({
  price: Schema.String.annotate({
    description: 'Real-time or the latest available price',
    jsonSchemaExamples: ['200.99001'],
  }),
})

export type GetPrice200ResponseSchema = Schema.Schema.Type<typeof GetPrice200ResponseSchema>

export const GetPriceTarget200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Symbol ticker of the instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the instrument',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency in which the instrument is traded',
    jsonSchemaExamples: ['USD'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['America/New_York'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where the instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNGS'],
  }),
  type: Schema.String.annotate({
    description: 'Type of the instrument',
    jsonSchemaExamples: ['Common Stock'],
  }),
}).annotate({ description: 'Meta information about the security' })

export type GetPriceTarget200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetPriceTarget200ResponseMetaSchema
>

export const GetPriceTarget200ResponsePriceTargetSchema = Schema.Struct({
  high: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Highest price target given by an analyst',
      jsonSchemaExamples: [220],
    }),
  ),
  median: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Median price target given across analysts',
      jsonSchemaExamples: [185],
    }),
  ),
  low: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Lowest price target given by an analyst',
      jsonSchemaExamples: [136],
    }),
  ),
  average: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average price target given across analysts',
      jsonSchemaExamples: [184.01],
    }),
  ),
  current: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current price from of a security',
      jsonSchemaExamples: [169.5672],
    }),
  ),
  currency: Schema.String.annotate({
    description: 'Currency in which the price targets values are quoted',
    jsonSchemaExamples: ['USD'],
  }),
}).annotate({ description: 'Price target information' })

export type GetPriceTarget200ResponsePriceTargetSchema = Schema.Schema.Type<
  typeof GetPriceTarget200ResponsePriceTargetSchema
>

export const GetPriceTarget200ResponseSchema = Schema.Struct({
  meta: GetPriceTarget200ResponseMetaSchema,
  price_target: GetPriceTarget200ResponsePriceTargetSchema,
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetPriceTarget200ResponseSchema = Schema.Schema.Type<
  typeof GetPriceTarget200ResponseSchema
>

export const GetProfile200ResponseSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker of the company',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the company',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange name where the company is listed',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market Identifier Code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  sector: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sector at which the company operates',
      jsonSchemaExamples: ['Technology'],
    }),
  ),
  industry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Industry at which company operates',
      jsonSchemaExamples: ['Consumer Electronics'],
    }),
  ),
  employees: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of employees in the company',
        jsonSchemaExamples: [147000],
      }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Website of the company',
      jsonSchemaExamples: ['http://www.apple.com'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the company activities',
      jsonSchemaExamples: [
        'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and...',
      ],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Issue type of the stock',
      jsonSchemaExamples: ['Common Stock'],
    }),
  ),
  CEO: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the CEO of the company',
      jsonSchemaExamples: ['Mr. Timothy D. Cook'],
    }),
  ),
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Street address of the company if presented',
      jsonSchemaExamples: ['One Apple Park Way'],
    }),
  ),
  address2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Secondary address of the company if presented',
      jsonSchemaExamples: ['Cupertino, CA 95014'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'City of the company if presented',
      jsonSchemaExamples: ['Cupertino'],
    }),
  ),
  zip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ZIP code of the company if presented',
      jsonSchemaExamples: ['95014'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'State of the company if presented',
      jsonSchemaExamples: ['CA'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country of the company if presented',
      jsonSchemaExamples: ['US'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Phone number of the company if presented',
      jsonSchemaExamples: ['408-996-1010'],
    }),
  ),
})

export type GetProfile200ResponseSchema = Schema.Schema.Type<typeof GetProfile200ResponseSchema>

export const GetQuote200ResponseFiftyTwoWeekSchema = Schema.Struct({
  low: Schema.optionalKey(
    Schema.String.annotate({ description: '52-week low price', jsonSchemaExamples: ['103.10000'] }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description: '52-week high price',
      jsonSchemaExamples: ['157.25999'],
    }),
  ),
  low_change: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Current price - 52-week low',
      jsonSchemaExamples: ['45.75001'],
    }),
  ),
  high_change: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Current price - 52-week high',
      jsonSchemaExamples: ['-8.40999'],
    }),
  ),
  low_change_percent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Percentage change from 52-week low',
      jsonSchemaExamples: ['44.37440'],
    }),
  ),
  high_change_percent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Percentage change from 52-week high',
      jsonSchemaExamples: ['-5.34782'],
    }),
  ),
  range: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Range between 52-week low and high',
      jsonSchemaExamples: ['103.099998 - 157.259995'],
    }),
  ),
}).annotate({ description: 'Collection of 52-week metrics' })

export type GetQuote200ResponseFiftyTwoWeekSchema = Schema.Schema.Type<
  typeof GetQuote200ResponseFiftyTwoWeekSchema
>

export const GetQuote200ResponseSchema = Schema.Struct({
  symbol: Schema.String.annotate({ description: 'Symbol passed', jsonSchemaExamples: ['AAPL'] }),
  name: Schema.String.annotate({
    description: 'Name of the instrument',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Exchange where instrument is traded',
      jsonSchemaExamples: ['NASDAQ'],
    }),
  ),
  mic_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Market identifier code (MIC) under ISO 10383 standard. Available for stocks, ETFs, mutual funds, bonds',
      jsonSchemaExamples: ['XNAS'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Currency in which the equity is denominated. Available for stocks, ETFs, mutual funds, bonds',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  datetime: Schema.String.annotate({
    description:
      'Datetime in defined timezone referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2021-09-16'],
  }),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Unix timestamp representing the opening candle of the specified interval',
      jsonSchemaExamples: [1631772000],
    }),
  last_quote_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp of last minute candle',
        jsonSchemaExamples: [1631772000],
      }),
  ),
  open: Schema.String.annotate({
    description: 'Price at the opening of current bar',
    jsonSchemaExamples: ['148.44000'],
  }),
  high: Schema.String.annotate({
    description: 'Highest price which occurred during the current bar',
    jsonSchemaExamples: ['148.96840'],
  }),
  low: Schema.String.annotate({
    description: 'Lowest price which occurred during the current bar',
    jsonSchemaExamples: ['147.22099'],
  }),
  close: Schema.String.annotate({
    description: 'Close price at the end of the bar',
    jsonSchemaExamples: ['148.85001'],
  }),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Trading volume during the bar. Available not for all instrument types',
      jsonSchemaExamples: ['67903927'],
    }),
  ),
  previous_close: Schema.String.annotate({
    description: 'Close price at the end of the previous bar',
    jsonSchemaExamples: ['149.09000'],
  }),
  change: Schema.String.annotate({
    description: 'Close - previous_close',
    jsonSchemaExamples: ['-0.23999'],
  }),
  percent_change: Schema.String.annotate({
    description: '(Close - previous_close) / previous_close * 100',
    jsonSchemaExamples: ['-0.16097'],
  }),
  average_volume: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Average volume of the specified period. Available not for all instrument types',
      jsonSchemaExamples: ['83571571'],
    }),
  ),
  rolling_1d_change: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Percent change in price between the current and the backward one, where period is 1 day. Available for crypto',
      jsonSchemaExamples: ['123.123'],
    }),
  ),
  rolling_7d_change: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Percent change in price between the current and the backward one, where period is 7 days. Available for crypto',
      jsonSchemaExamples: ['123.123'],
    }),
  ),
  rolling_change: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Percent change in price between the current and the backward one, where period specified in request param rolling_period. Available for crypto',
      jsonSchemaExamples: ['123.123'],
    }),
  ),
  is_market_open: Schema.Boolean.annotate({
    description: 'True if market is open; false if closed',
    jsonSchemaExamples: [false],
  }),
  fifty_two_week: GetQuote200ResponseFiftyTwoWeekSchema,
  extended_change: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Diff between the regular close price and the latest extended price. Displayed only if prepost is true',
      jsonSchemaExamples: ['0.09'],
    }),
  ),
  extended_percent_change: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Percent change in price between the regular close price and the latest extended price. Displayed only if prepost is true',
      jsonSchemaExamples: ['0.05'],
    }),
  ),
  extended_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Latest extended price. Displayed only if prepost is true',
      jsonSchemaExamples: ['125.22'],
    }),
  ),
  extended_timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp of the last extended price. Displayed only if prepost is true',
        jsonSchemaExamples: [1649845281],
      }),
  ),
})

export type GetQuote200ResponseSchema = Schema.Schema.Type<typeof GetQuote200ResponseSchema>

export const GetRecommendations200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Symbol ticker of the instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the instrument',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency in which the instrument is traded',
    jsonSchemaExamples: ['USD'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['America/New_York'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where the instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNGS'],
  }),
  type: Schema.String.annotate({
    description: 'Type of the instrument',
    jsonSchemaExamples: ['Common Stock'],
  }),
}).annotate({ description: 'Metadata about the symbol' })

export type GetRecommendations200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetRecommendations200ResponseMetaSchema
>

export const GetRecommendations200ResponseTrendsCurrentMonthSchema = Schema.Struct({
  strong_buy: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a strong buy recommendation',
        jsonSchemaExamples: [13],
      }),
  ),
  buy: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a buy recommendation',
        jsonSchemaExamples: [20],
      }),
  ),
  hold: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a hold recommendation',
        jsonSchemaExamples: [8],
      }),
  ),
  sell: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a sell recommendation',
        jsonSchemaExamples: [0],
      }),
  ),
  strong_sell: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a strong sell recommendation',
        jsonSchemaExamples: [0],
      }),
  ),
}).annotate({ description: 'Current month recommendations' })

export type GetRecommendations200ResponseTrendsCurrentMonthSchema = Schema.Schema.Type<
  typeof GetRecommendations200ResponseTrendsCurrentMonthSchema
>

export const GetRecommendations200ResponseTrendsPreviousMonthSchema = Schema.Struct({
  strong_buy: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a strong buy recommendation',
        jsonSchemaExamples: [13],
      }),
  ),
  buy: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a buy recommendation',
        jsonSchemaExamples: [20],
      }),
  ),
  hold: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a hold recommendation',
        jsonSchemaExamples: [8],
      }),
  ),
  sell: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a sell recommendation',
        jsonSchemaExamples: [0],
      }),
  ),
  strong_sell: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a strong sell recommendation',
        jsonSchemaExamples: [0],
      }),
  ),
}).annotate({ description: 'Previous month recommendations' })

export type GetRecommendations200ResponseTrendsPreviousMonthSchema = Schema.Schema.Type<
  typeof GetRecommendations200ResponseTrendsPreviousMonthSchema
>

export const GetRecommendations200ResponseTrends2MonthsAgoSchema = Schema.Struct({
  strong_buy: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a strong buy recommendation',
        jsonSchemaExamples: [13],
      }),
  ),
  buy: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a buy recommendation',
        jsonSchemaExamples: [20],
      }),
  ),
  hold: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a hold recommendation',
        jsonSchemaExamples: [8],
      }),
  ),
  sell: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a sell recommendation',
        jsonSchemaExamples: [0],
      }),
  ),
  strong_sell: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a strong sell recommendation',
        jsonSchemaExamples: [0],
      }),
  ),
}).annotate({ description: 'Two months ago recommendations' })

export type GetRecommendations200ResponseTrends2MonthsAgoSchema = Schema.Schema.Type<
  typeof GetRecommendations200ResponseTrends2MonthsAgoSchema
>

export const GetRecommendations200ResponseTrends3MonthsAgoSchema = Schema.Struct({
  strong_buy: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a strong buy recommendation',
        jsonSchemaExamples: [13],
      }),
  ),
  buy: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a buy recommendation',
        jsonSchemaExamples: [20],
      }),
  ),
  hold: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a hold recommendation',
        jsonSchemaExamples: [8],
      }),
  ),
  sell: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a sell recommendation',
        jsonSchemaExamples: [0],
      }),
  ),
  strong_sell: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that give a strong sell recommendation',
        jsonSchemaExamples: [0],
      }),
  ),
}).annotate({ description: 'Three months ago recommendations' })

export type GetRecommendations200ResponseTrends3MonthsAgoSchema = Schema.Schema.Type<
  typeof GetRecommendations200ResponseTrends3MonthsAgoSchema
>

export const GetRecommendations200ResponseTrendsSchema = Schema.Struct({
  current_month: Schema.optionalKey(GetRecommendations200ResponseTrendsCurrentMonthSchema),
  previous_month: Schema.optionalKey(GetRecommendations200ResponseTrendsPreviousMonthSchema),
  '2_months_ago': Schema.optionalKey(GetRecommendations200ResponseTrends2MonthsAgoSchema),
  '3_months_ago': Schema.optionalKey(GetRecommendations200ResponseTrends3MonthsAgoSchema),
}).annotate({ description: 'Analyst recommendations trends' })

export type GetRecommendations200ResponseTrendsSchema = Schema.Schema.Type<
  typeof GetRecommendations200ResponseTrendsSchema
>

export const GetRecommendations200ResponseSchema = Schema.Struct({
  meta: GetRecommendations200ResponseMetaSchema,
  trends: GetRecommendations200ResponseTrendsSchema,
  rating: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Rating from 0 to 10 represents overall analysts' recommendation. 0 to 2 - strong sell, 2 to 4 - sell, 4 to 6 - hold, 6 to 8 - buy, 8 to 10 - strong buy.",
      jsonSchemaExamples: [8.2],
    }),
  ),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetRecommendations200ResponseSchema = Schema.Schema.Type<
  typeof GetRecommendations200ResponseSchema
>

export const GetRevenueEstimate200ResponseRevenueEstimateInnerSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date of the estimate',
      jsonSchemaExamples: ['2022-09-30'],
    }),
  ),
  period: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      jsonSchemaExamples: ['current_quarter'],
    }),
  ),
  number_of_analysts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of analysts that made the estimation',
        jsonSchemaExamples: [24],
      }),
  ),
  avg_estimate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average estimation across analysts',
      jsonSchemaExamples: [88631500000],
    }),
  ),
  low_estimate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Lowest estimation given by an analyst',
      jsonSchemaExamples: [85144300000],
    }),
  ),
  high_estimate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Highest estimation given by an analyst',
      jsonSchemaExamples: [92794900000],
    }),
  ),
  year_ago_sales: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total revenue received a year ago relative to period',
      jsonSchemaExamples: [83360000000],
    }),
  ),
  sales_growth: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Estimated sales growth of the period in relation to year-ago sales in prc (%)',
      jsonSchemaExamples: [0.06],
    }),
  ),
})

export type GetRevenueEstimate200ResponseRevenueEstimateInnerSchema = Schema.Schema.Type<
  typeof GetRevenueEstimate200ResponseRevenueEstimateInnerSchema
>

export const GetRevenueEstimate200ResponseSchema = Schema.Struct({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  revenue_estimate: Schema.Array(GetRevenueEstimate200ResponseRevenueEstimateInnerSchema).annotate({
    description: 'Revenue estimate data',
  }),
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetRevenueEstimate200ResponseSchema = Schema.Schema.Type<
  typeof GetRevenueEstimate200ResponseSchema
>

export const GetTimeSeriesRoc200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ROC - Rate of change'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The time period used for calculation', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesRoc200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRoc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRoc200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesRoc200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesRoc200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRoc200ResponseMetaSchema
>

export const GetTimeSeriesRoc200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  roc: Schema.String.annotate({ description: 'roc value', jsonSchemaExamples: ['-0.56383'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesRoc200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRoc200ResponseValuesInnerSchema
>

export const GetTimeSeriesRoc200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesRoc200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesRoc200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesRoc200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRoc200ResponseSchema
>

export const GetTimeSeriesRocp200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ROCP - Rate of change percentage'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesRocp200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocp200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocp200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesRocp200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesRocp200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocp200ResponseMetaSchema
>

export const GetTimeSeriesRocp200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  rocp: Schema.String.annotate({ description: 'ROCP value', jsonSchemaExamples: ['-0.00564'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesRocp200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocp200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocp200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesRocp200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesRocp200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesRocp200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocp200ResponseSchema
>

export const GetTimeSeriesRocr200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ROCR - Rate of change ratio'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of periods to average over', jsonSchemaExamples: [9] }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesRocr200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocr200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesRocr200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesRocr200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocr200ResponseMetaSchema
>

export const GetTimeSeriesRocr200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  rocr: Schema.String.annotate({ description: 'ROCR value', jsonSchemaExamples: ['0.99436'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesRocr200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocr200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocr200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesRocr200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesRocr200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesRocr200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocr200ResponseSchema
>

export const GetTimeSeriesRocr100200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ROCR100 - Rate of change ratio 100 scale'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesRocr100200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocr100200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocr100200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesRocr100200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesRocr100200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocr100200ResponseMetaSchema
>

export const GetTimeSeriesRocr100200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  rocr100: Schema.String.annotate({
    description: 'rocr100 value',
    jsonSchemaExamples: ['99.43617'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesRocr100200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocr100200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocr100200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesRocr100200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesRocr100200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesRocr100200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRocr100200ResponseSchema
>

export const GetTimeSeriesRsi200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['RSI - Relative Strength Index'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [14],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesRsi200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRsi200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesRsi200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesRsi200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRsi200ResponseMetaSchema
>

export const GetTimeSeriesRsi200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  rsi: Schema.String.annotate({ description: 'RSI value', jsonSchemaExamples: ['16.57887'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesRsi200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesRsi200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesRsi200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesRsi200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesRsi200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRsi200ResponseSchema
>

export const GetTimeSeriesRvol200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['RVOL - Relative Volume Indicator'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [14],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesRvol200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRvol200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRvol200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesRvol200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesRvol200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRvol200ResponseMetaSchema
>

export const GetTimeSeriesRvol200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  rvol: Schema.String.annotate({ description: 'RVOL value', jsonSchemaExamples: ['2.9054'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesRvol200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRvol200ResponseValuesInnerSchema
>

export const GetTimeSeriesRvol200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesRvol200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesRvol200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesRvol200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesRvol200ResponseSchema
>

export const GetSourceSanctionedEntities200ResponseSchema = Schema.Struct({
  sanctions: Schema.Array(ResponseSanctionedEntitiySchema).annotate({
    description: 'List of sanctioned entities',
  }),
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total number of sanctioned entities', jsonSchemaExamples: [143] }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetSourceSanctionedEntities200ResponseSchema = Schema.Schema.Type<
  typeof GetSourceSanctionedEntities200ResponseSchema
>

export const GetTimeSeriesSar200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['SAR - Parabolic SAR'],
  }),
  acceleration: Schema.Number.annotate({
    description: 'The acceleration factor used in the indicator calculation',
    jsonSchemaExamples: [0.02],
  }),
  maximum: Schema.Number.annotate({
    description: 'The maximum value considered for the indicator calculation',
    jsonSchemaExamples: [0.2],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesSar200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSar200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSar200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesSar200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesSar200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSar200ResponseMetaSchema
>

export const GetTimeSeriesSar200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  sar: Schema.String.annotate({ description: 'SAR value', jsonSchemaExamples: ['201.54365'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesSar200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSar200ResponseValuesInnerSchema
>

export const GetTimeSeriesSar200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesSar200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesSar200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesSar200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSar200ResponseSchema
>

export const GetTimeSeriesSarExt200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['SAREXT - Parabolic SAR Extended'],
  }),
  start_value: Schema.Number.annotate({
    description: 'The initial value for the indicator calculation',
    jsonSchemaExamples: [0],
  }),
  offset_on_reverse: Schema.Number.annotate({
    description: "The adjustment applied when the indicator's direction changes",
    jsonSchemaExamples: [0],
  }),
  acceleration_limit_long: Schema.Number.annotate({
    description: 'The maximum acceleration value for long positions',
    jsonSchemaExamples: [0.02],
  }),
  acceleration_long: Schema.Number.annotate({
    description: 'The acceleration value for long positions',
    jsonSchemaExamples: [0.02],
  }),
  acceleration_max_long: Schema.Number.annotate({
    description: 'The highest allowed acceleration for long positions',
    jsonSchemaExamples: [0.2],
  }),
  acceleration_limit_short: Schema.Number.annotate({
    description: 'The maximum acceleration value for short positions',
    jsonSchemaExamples: [0.02],
  }),
  acceleration_short: Schema.Number.annotate({
    description: 'The acceleration value for short positions',
    jsonSchemaExamples: [0.02],
  }),
  acceleration_max_short: Schema.Number.annotate({
    description: 'The highest allowed acceleration for short positions',
    jsonSchemaExamples: [0.2],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesSarExt200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSarExt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSarExt200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesSarExt200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesSarExt200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSarExt200ResponseMetaSchema
>

export const GetTimeSeriesSarExt200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-04-02'],
  }),
  sarext: Schema.String.annotate({
    description: 'SAREXT value',
    jsonSchemaExamples: ['214.059460'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesSarExt200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSarExt200ResponseValuesInnerSchema
>

export const GetTimeSeriesSarExt200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesSarExt200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesSarExt200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesSarExt200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSarExt200ResponseSchema
>

export const GetTimeSeriesSma200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['SMA - Simple Moving Average'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesSma200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSma200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesSma200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesSma200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSma200ResponseMetaSchema
>

export const GetTimeSeriesSma200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  sma: Schema.String.annotate({ description: 'SMA value', jsonSchemaExamples: ['201.41205'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesSma200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSma200ResponseValuesInnerSchema
>

export const GetTimeSeriesSma200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesSma200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesSma200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesSma200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSma200ResponseSchema
>

export const GetSplits200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Ticker symbol of instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the instrument',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency in which the instrument is denominated',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['America/New_York'],
  }),
}).annotate({ description: 'Metadata about the instrument' })

export type GetSplits200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetSplits200ResponseMetaSchema
>

export const GetSplits200ResponseSplitsInnerSchema = Schema.Struct({
  date: Schema.String.annotate({
    description: 'Stands for the split date',
    jsonSchemaExamples: ['2020-08-31'],
  }),
  description: Schema.String.annotate({
    description: 'Specification of the split event',
    jsonSchemaExamples: ['4-for-1 split'],
  }),
  ratio: Schema.Number.annotate({
    description:
      "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
    jsonSchemaExamples: [0.25],
  }),
  from_factor: Schema.Number.annotate({
    description: 'From factor of the split',
    jsonSchemaExamples: [4],
  }),
  to_factor: Schema.Number.annotate({
    description: 'To factor of the split',
    jsonSchemaExamples: [1],
  }),
})

export type GetSplits200ResponseSplitsInnerSchema = Schema.Schema.Type<
  typeof GetSplits200ResponseSplitsInnerSchema
>

export const GetSplits200ResponseSchema = Schema.Struct({
  meta: GetSplits200ResponseMetaSchema,
  splits: Schema.Array(GetSplits200ResponseSplitsInnerSchema).annotate({
    description: 'List of stock splits',
  }),
})

export type GetSplits200ResponseSchema = Schema.Schema.Type<typeof GetSplits200ResponseSchema>

export const GetTimeSeriesSqrt200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['SQRT - Square Root'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesSqrt200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSqrt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSqrt200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesSqrt200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesSqrt200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSqrt200ResponseMetaSchema
>

export const GetTimeSeriesSqrt200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  sqrt: Schema.String.annotate({ description: 'SQRT value', jsonSchemaExamples: ['14.17921'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesSqrt200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSqrt200ResponseValuesInnerSchema
>

export const GetTimeSeriesSqrt200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesSqrt200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesSqrt200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesSqrt200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSqrt200ResponseSchema
>

export const GetStatistics200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'Symbol ticker of instrument',
    jsonSchemaExamples: ['AAPL'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the company',
    jsonSchemaExamples: ['Apple Inc'],
  }),
  currency: Schema.String.annotate({
    description: 'Currency of the instrument',
    jsonSchemaExamples: ['USD'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange where instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'Market identifier code (MIC) under ISO 10383 standard',
    jsonSchemaExamples: ['XNAS'],
  }),
  exchange_timezone: Schema.String.annotate({
    description: 'Timezone of the exchange',
    jsonSchemaExamples: ['America/New_York'],
  }),
}).annotate({ description: 'Json object with request general information' })

export type GetStatistics200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseMetaSchema
>

export const GetStatistics200ResponseStatisticsValuationsMetricsSchema = Schema.Struct({
  market_capitalization: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Refers to the market value of the company's outstanding shares",
      jsonSchemaExamples: [2546807865344],
    }),
  ),
  enterprise_value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to enterprise value (EV) of the company, often used as a more comprehensive alternative to market capitalization',
      jsonSchemaExamples: [2620597731328],
    }),
  ),
  trailing_pe: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to the trailing price-to-earnings (P/E). It is calculated by taking the current stock price and dividing it by the trailing earnings per share (EPS) for the past 12 months',
      jsonSchemaExamples: [30.162493],
    }),
  ),
  forward_pe: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to the forward price-to-earnings ratio. It is calculated by dividing the current share price by the estimated future earnings per share',
      jsonSchemaExamples: [26.982489],
    }),
  ),
  peg_ratio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The price/earnings to growth (PEG) ratio is a price-to-earnings ratio divided by the growth rate of the earnings',
      jsonSchemaExamples: [1.4],
    }),
  ),
  price_to_sales_ttm: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The price-to-sales (P/S) ratio is a valuation ratio that compares the market capitalization to its revenues over the last 12 months',
      jsonSchemaExamples: [7.336227],
    }),
  ),
  price_to_book_mrq: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The price-to-book (P/B) ratio is equal to the current share price divided by the book value of all shares (BVPS) over the last quarter',
      jsonSchemaExamples: [39.68831],
    }),
  ),
  enterprise_to_revenue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The enterprise value-to-revenue multiple (EV/R) is a measure that compares enterprise value to revenue',
      jsonSchemaExamples: [7.549],
    }),
  ),
  enterprise_to_ebitda: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The enterprise value-to-ebitda multiple (EV/EBITDA) is a measure that compares enterprise value to EBITDA',
      jsonSchemaExamples: [23.623],
    }),
  ),
}).annotate({ description: 'Valuation metrics of the company' })

export type GetStatistics200ResponseStatisticsValuationsMetricsSchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseStatisticsValuationsMetricsSchema
>

export const GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema = Schema.Struct({
  revenue_ttm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to total revenue over the last 12 months',
      jsonSchemaExamples: [347155005440],
    }),
  ),
  revenue_per_share_ttm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to revenue per share over the last 12 months',
      jsonSchemaExamples: [20.61],
    }),
  ),
  quarterly_revenue_growth: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to quarterly revenue growth year over year',
      jsonSchemaExamples: [0.364],
    }),
  ),
  gross_profit_ttm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to gross profit over the last 12 months',
      jsonSchemaExamples: [104956000000],
    }),
  ),
  ebitda: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure; EBITDA is not calculated for banks',
      jsonSchemaExamples: [110934999040],
    }),
  ),
  net_income_to_common_ttm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to net income applicable to common shares over the last 12 months',
      jsonSchemaExamples: [86801997824],
    }),
  ),
  diluted_eps_ttm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to diluted EPS measure over the last 12 months',
      jsonSchemaExamples: [5.108],
    }),
  ),
  quarterly_earnings_growth_yoy: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to quarterly earnings growth year over year',
      jsonSchemaExamples: [0.932],
    }),
  ),
}).annotate({ description: 'Income statement information' })

export type GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema
>

export const GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema = Schema.Struct({
  total_cash_mrq: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to total cash measure for the most recent quarter',
      jsonSchemaExamples: [61696000000],
    }),
  ),
  total_cash_per_share_mrq: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to total cash per share measure for the most recent quarter',
      jsonSchemaExamples: [3.732],
    }),
  ),
  total_debt_mrq: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to total debt measure for the most recent quarter',
      jsonSchemaExamples: [135491002368],
    }),
  ),
  total_debt_to_equity_mrq: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to total debt to equity measure for the most recent quarter',
      jsonSchemaExamples: [210.782],
    }),
  ),
  current_ratio_mrq: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to current ratio (total assets / total liabilities) ratio for the most recent quarter',
      jsonSchemaExamples: [1.062],
    }),
  ),
  book_value_per_share_mrq: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to book value per share (BVPS) ratio for the most recent quarter',
      jsonSchemaExamples: [3.882],
    }),
  ),
}).annotate({ description: 'Balance sheet information' })

export type GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema
>

export const GetStatistics200ResponseStatisticsFinancialsCashFlowSchema = Schema.Struct({
  operating_cash_flow_ttm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to operating cash flow measure over the last 12 months',
      jsonSchemaExamples: [104414003200],
    }),
  ),
  levered_free_cash_flow_ttm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to levered free cash flow measure over the last 12 months',
      jsonSchemaExamples: [80625876992],
    }),
  ),
}).annotate({ description: 'Cash flow information' })

export type GetStatistics200ResponseStatisticsFinancialsCashFlowSchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseStatisticsFinancialsCashFlowSchema
>

export const GetStatistics200ResponseStatisticsFinancialsSchema = Schema.Struct({
  fiscal_year_ends: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Refers to the completion of the last 12-month accounting period',
      jsonSchemaExamples: ['2020-09-26'],
    }),
  ),
  most_recent_quarter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The most recent quarter (MRQ) refers to the fiscal quarter that most recently ended',
      jsonSchemaExamples: ['2021-06-26'],
    }),
  ),
  gross_margin: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The portion of a company's revenue left over after direct costs are subtracted",
      jsonSchemaExamples: [46.57807],
    }),
  ),
  profit_margin: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to gross profit margin. Calculated by dividing net income by sales revenue',
      jsonSchemaExamples: [0.25004],
    }),
  ),
  operating_margin: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Operating margin is calculated by dividing operating income by net sales',
      jsonSchemaExamples: [0.28788],
    }),
  ),
  return_on_assets_ttm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Return on assets (ROA) is calculated by dividing net income by total assets',
      jsonSchemaExamples: [0.19302],
    }),
  ),
  return_on_equity_ttm: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Return on equity (ROE) is calculated by dividing net income by average shareholders' equity",
      jsonSchemaExamples: [1.27125],
    }),
  ),
  income_statement: Schema.optionalKey(
    GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema,
  ),
  balance_sheet: Schema.optionalKey(GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema),
  cash_flow: Schema.optionalKey(GetStatistics200ResponseStatisticsFinancialsCashFlowSchema),
}).annotate({ description: 'Financial information of the company' })

export type GetStatistics200ResponseStatisticsFinancialsSchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseStatisticsFinancialsSchema
>

export const GetStatistics200ResponseStatisticsStockStatisticsSchema = Schema.Struct({
  shares_outstanding: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers for the shares outstanding currently held by all its shareholders',
      jsonSchemaExamples: [16530199552],
    }),
  ),
  float_shares: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to floating stock is the number of public shares a company has available for trading on the open market',
      jsonSchemaExamples: [16513305231],
    }),
  ),
  avg_10_volume: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to the average 10 days volume',
        jsonSchemaExamples: [72804757],
      }),
  ),
  avg_90_volume: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to the average 90 days volume',
        jsonSchemaExamples: [77013078],
      }),
  ),
  shares_short: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Refers to the number of shares that have been shorted',
        jsonSchemaExamples: [93105968],
      }),
  ),
  short_ratio: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to short ratio measure',
      jsonSchemaExamples: [1.19],
    }),
  ),
  short_percent_of_shares_outstanding: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to the number of shorted shares divided by the number of shares outstanding',
      jsonSchemaExamples: [0.0056],
    }),
  ),
  percent_held_by_insiders: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the percentage of shares held by the company insiders',
      jsonSchemaExamples: [0.00071000005],
    }),
  ),
  percent_held_by_institutions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the percentage of shares held by the institutions',
      jsonSchemaExamples: [0.58474],
    }),
  ),
}).annotate({ description: 'Stock statistics of the company' })

export type GetStatistics200ResponseStatisticsStockStatisticsSchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseStatisticsStockStatisticsSchema
>

export const GetStatistics200ResponseStatisticsStockPriceSummarySchema = Schema.Struct({
  fifty_two_week_low: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the lowest price at which stock traded during a year',
      jsonSchemaExamples: [103.1],
    }),
  ),
  fifty_two_week_high: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the highest price at which stock traded during a year',
      jsonSchemaExamples: [157.26],
    }),
  ),
  fifty_two_week_change: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the change between lowest and highest prices during a year',
      jsonSchemaExamples: [0.375625],
    }),
  ),
  beta: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to beta measure relative to the primary benchmark (index) of the country',
      jsonSchemaExamples: [1.201965],
    }),
  ),
  day_50_ma: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the 50-day simple moving average',
      jsonSchemaExamples: [148.96686],
    }),
  ),
  day_200_ma: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the 200-day simple moving average',
      jsonSchemaExamples: [134.42506],
    }),
  ),
}).annotate({ description: 'Stock price summary of the company' })

export type GetStatistics200ResponseStatisticsStockPriceSummarySchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseStatisticsStockPriceSummarySchema
>

export const GetStatistics200ResponseStatisticsDividendsAndSplitsSchema = Schema.Struct({
  forward_annual_dividend_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the forward dividend yield estimation in the currency of instrument',
      jsonSchemaExamples: [0.88],
    }),
  ),
  forward_annual_dividend_yield: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the forward dividend yield percentage relative to stock price',
      jsonSchemaExamples: [0.0057],
    }),
  ),
  trailing_annual_dividend_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to the trailing dividend yield rate in the currency of instrument over the last 12 months',
      jsonSchemaExamples: [0.835],
    }),
  ),
  trailing_annual_dividend_yield: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the trailing dividend yield percentage relative to stock price',
      jsonSchemaExamples: [0.0053832764],
    }),
  ),
  '5_year_average_dividend_yield': Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Refers to the average 5 years dividend yield',
      jsonSchemaExamples: [1.27],
    }),
  ),
  payout_ratio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Refers to payout ratio, showing the proportion of earnings a company pays its shareholders in the form of dividends',
      jsonSchemaExamples: [0.16309999],
    }),
  ),
  dividend_frequency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Refers to how often a stock or fund pays dividends',
      jsonSchemaExamples: ['Quarterly'],
    }),
  ),
  dividend_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Refers to the last dividend payout date',
      jsonSchemaExamples: ['2021-08-12'],
    }),
  ),
  ex_dividend_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Refers to the last ex-dividend payout date',
      jsonSchemaExamples: ['2021-08-06'],
    }),
  ),
  last_split_factor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specification of the last split event',
      jsonSchemaExamples: ['4-for-1 split'],
    }),
  ),
  last_split_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Refers for the last split date',
      jsonSchemaExamples: ['2020-08-31'],
    }),
  ),
}).annotate({ description: 'Dividends and splits information of the company' })

export type GetStatistics200ResponseStatisticsDividendsAndSplitsSchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseStatisticsDividendsAndSplitsSchema
>

export const GetStatistics200ResponseStatisticsSchema = Schema.Struct({
  valuations_metrics: Schema.optionalKey(GetStatistics200ResponseStatisticsValuationsMetricsSchema),
  financials: Schema.optionalKey(GetStatistics200ResponseStatisticsFinancialsSchema),
  stock_statistics: Schema.optionalKey(GetStatistics200ResponseStatisticsStockStatisticsSchema),
  stock_price_summary: Schema.optionalKey(
    GetStatistics200ResponseStatisticsStockPriceSummarySchema,
  ),
  dividends_and_splits: Schema.optionalKey(
    GetStatistics200ResponseStatisticsDividendsAndSplitsSchema,
  ),
}).annotate({ description: 'Statistics of the company' })

export type GetStatistics200ResponseStatisticsSchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseStatisticsSchema
>

export const GetStatistics200ResponseSchema = Schema.Struct({
  meta: GetStatistics200ResponseMetaSchema,
  statistics: GetStatistics200ResponseStatisticsSchema,
})

export type GetStatistics200ResponseSchema = Schema.Schema.Type<
  typeof GetStatistics200ResponseSchema
>

export const GetTimeSeriesStdDev200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['STDDEV - Standard Deviation'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
  sd: Schema.Number.annotate({
    description: 'The standard deviation applied in the calculation',
    jsonSchemaExamples: [2],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesStdDev200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStdDev200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStdDev200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesStdDev200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesStdDev200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStdDev200ResponseMetaSchema
>

export const GetTimeSeriesStdDev200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  stddev: Schema.String.annotate({
    description: 'Standard Deviation value',
    jsonSchemaExamples: ['0.86613'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesStdDev200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStdDev200ResponseValuesInnerSchema
>

export const GetTimeSeriesStdDev200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesStdDev200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesStdDev200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesStdDev200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStdDev200ResponseSchema
>

export const GetTimeSeriesStoch200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['STOCH - Stochastic Oscillator'],
  }),
  fast_k_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the fast %K line in the Stochastic Oscillator',
      jsonSchemaExamples: [14],
    }),
  slow_k_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the slow %K line in the Stochastic Oscillator',
      jsonSchemaExamples: [1],
    }),
  slow_d_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period for the slow %D line in the Stochastic Oscillator',
      jsonSchemaExamples: [3],
    }),
  slow_kma_type: Schema.String.annotate({
    description: 'The type of slow %K Moving Average used',
    jsonSchemaExamples: ['SMA'],
  }),
  slow_dma_type: Schema.String.annotate({
    description: 'The type of slow Displaced Moving Average used',
    jsonSchemaExamples: ['SMA'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesStoch200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStoch200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStoch200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesStoch200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesStoch200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStoch200ResponseMetaSchema
>

export const GetTimeSeriesStoch200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  slow_k: Schema.String.annotate({ description: 'slow_k value', jsonSchemaExamples: ['11.35168'] }),
  slow_d: Schema.String.annotate({ description: 'slow_d value', jsonSchemaExamples: ['7.5293'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesStoch200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStoch200ResponseValuesInnerSchema
>

export const GetTimeSeriesStoch200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesStoch200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesStoch200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesStoch200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStoch200ResponseSchema
>

export const GetTimeSeriesStochF200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['STOCHF - Stochastic Fast'],
  }),
  fast_k_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The fast_k period used for calculation in the indicator',
      jsonSchemaExamples: [14],
    }),
  fast_d_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The fast_d period used for calculation in the indicator',
      jsonSchemaExamples: [3],
    }),
  fast_dma_type: Schema.String.annotate({
    description: 'The type of fast Displaced Moving Average used',
    jsonSchemaExamples: ['SMA'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesStochF200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStochF200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStochF200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesStochF200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesStochF200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStochF200ResponseMetaSchema
>

export const GetTimeSeriesStochF200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  fast_k: Schema.String.annotate({ description: 'fast_k value', jsonSchemaExamples: ['11.35168'] }),
  fast_d: Schema.String.annotate({ description: 'fast_d value', jsonSchemaExamples: ['7.5293'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesStochF200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStochF200ResponseValuesInnerSchema
>

export const GetTimeSeriesStochF200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesStochF200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesStochF200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesStochF200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStochF200ResponseSchema
>

export const GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['STOCHRSI - Stochastic RSI'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  rsi_length: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Length of period for calculating the RSI component',
      jsonSchemaExamples: [14],
    }),
  stoch_length: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Period length for computing the stochastic oscillator of the RSI',
      jsonSchemaExamples: [14],
    }),
  k_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Period for smoothing the %K line', jsonSchemaExamples: [3] }),
  d_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Period for smoothing the %D line, which is a moving average of %K',
      jsonSchemaExamples: [3],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStochRsi200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesStochRsi200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStochRsi200ResponseMetaSchema
>

export const GetTimeSeriesStochRsi200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  k: Schema.String.annotate({ description: 'K value', jsonSchemaExamples: ['100.0'] }),
  d: Schema.String.annotate({ description: 'D value', jsonSchemaExamples: ['33.33333'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesStochRsi200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStochRsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesStochRsi200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesStochRsi200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesStochRsi200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesStochRsi200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesStochRsi200ResponseSchema
>

export const GetStocks200ResponseSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Count', jsonSchemaExamples: [100] }),
  data: Schema.Array(StocksResponseItemSchema).annotate({
    description: 'List of stock instruments',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetStocks200ResponseSchema = Schema.Schema.Type<typeof GetStocks200ResponseSchema>

export const GetTimeSeriesSub200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['SUB - Arithmetic Subtraction'],
  }),
  series_type_1: Schema.String.annotate({
    description: 'First price data type on which technical indicator is calculated',
    jsonSchemaExamples: ['open'],
  }),
  series_type_2: Schema.String.annotate({
    description: 'Second price data type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesSub200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSub200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSub200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesSub200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesSub200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSub200ResponseMetaSchema
>

export const GetTimeSeriesSub200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  sub: Schema.String.annotate({ description: 'SUB value', jsonSchemaExamples: ['0.404'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesSub200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSub200ResponseValuesInnerSchema
>

export const GetTimeSeriesSub200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesSub200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesSub200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesSub200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSub200ResponseSchema
>

export const GetTimeSeriesSum200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['SUM - Summation'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesSum200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSum200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSum200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesSum200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesSum200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSum200ResponseMetaSchema
>

export const GetTimeSeriesSum200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  sum: Schema.String.annotate({ description: 'Sum value', jsonSchemaExamples: ['1812.70842'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesSum200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSum200ResponseValuesInnerSchema
>

export const GetTimeSeriesSum200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesSum200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesSum200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesSum200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSum200ResponseSchema
>

export const GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['SUPERTREND - SuperTrend Indicator'],
  }),
  period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The period used for calculation in the indicator',
      jsonSchemaExamples: [10],
    }),
  multiplier: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: "The factor used to adjust the indicator's sensitivity",
      jsonSchemaExamples: [3],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSuperTrend200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesSuperTrend200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSuperTrend200ResponseMetaSchema
>

export const GetTimeSeriesSuperTrend200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  supertrend: Schema.String.annotate({
    description: 'SuperTrend value',
    jsonSchemaExamples: ['201.56432'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesSuperTrend200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSuperTrend200ResponseValuesInnerSchema
>

export const GetTimeSeriesSuperTrend200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesSuperTrend200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesSuperTrend200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesSuperTrend200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSuperTrend200ResponseSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema = Schema.Struct(
  {
    name: Schema.String.annotate({
      description: 'Name of the technical indicator',
      jsonSchemaExamples: ['SUPERTREND_HEIKINASHICANDLES - SuperTrendHeikinAshiCandles Indicator'],
    }),
    period: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The period used for calculation in the indicator',
        jsonSchemaExamples: [10],
      }),
    multiplier: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The multiplier used for calculation in the indicator',
        jsonSchemaExamples: [3],
      }),
  },
).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema =
  Schema.Schema.Type<typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(
      GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema,
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  supertrend: Schema.String.annotate({
    description: 'SuperTrend value',
    jsonSchemaExamples: ['201.66713'],
  }),
  heikinhighs: Schema.String.annotate({
    description: 'Heikin-Ashi high values',
    jsonSchemaExamples: ['201.25599'],
  }),
  heikinopens: Schema.String.annotate({
    description: 'Heikin-Ashi open values',
    jsonSchemaExamples: ['200.9825'],
  }),
  heikincloses: Schema.String.annotate({
    description: 'Heikin-Ashi close values',
    jsonSchemaExamples: ['201.02449'],
  }),
  heikinlows: Schema.String.annotate({
    description: 'Heikin-Ashi low values',
    jsonSchemaExamples: ['200.85199'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema =
  Schema.Schema.Type<typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema,
  values: Schema.Array(
    GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema,
  ).annotate({ description: 'Array of time series data points' }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema
>

export const GetSymbolSearch200ResponseSchema = Schema.Struct({
  data: Schema.Array(SymbolSearchResponseItemSchema).annotate({
    description: 'List of symbols matching the search criteria',
  }),
  status: Schema.String.annotate({
    description: 'Status of the response',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetSymbolSearch200ResponseSchema = Schema.Schema.Type<
  typeof GetSymbolSearch200ResponseSchema
>

export const GetTimeSeriesT3ma200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['T3MA - Triple Exponential Moving Average'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
  v_factor: Schema.Number.annotate({
    description: "The factor used to adjust the indicator's volatility",
    jsonSchemaExamples: [0.7],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesT3ma200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesT3ma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesT3ma200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesT3ma200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesT3ma200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesT3ma200ResponseMetaSchema
>

export const GetTimeSeriesT3ma200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  t3ma: Schema.String.annotate({ description: 'T3MA value', jsonSchemaExamples: ['201.56277'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesT3ma200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesT3ma200ResponseValuesInnerSchema
>

export const GetTimeSeriesT3ma200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesT3ma200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesT3ma200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesT3ma200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesT3ma200ResponseSchema
>

export const GetTaxInfo200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'The ticker symbol of an instrument for which data was requested',
    jsonSchemaExamples: ['SKYQ'],
  }),
  name: Schema.String.annotate({
    description: 'The instrument name',
    jsonSchemaExamples: ['Sky Quarry Inc.'],
  }),
  exchange: Schema.String.annotate({
    description: 'The exchange name where the instrument is traded',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  mic_code: Schema.String.annotate({
    description: 'The Market Identifier Code (MIC) of the exchange where the instrument is traded',
    jsonSchemaExamples: ['XNCM'],
  }),
  country: Schema.String.annotate({
    description: 'The instrument country name',
    jsonSchemaExamples: ['United States'],
  }),
}).annotate({ description: 'Metadata about the requested instrument' })

export type GetTaxInfo200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTaxInfo200ResponseMetaSchema
>

export const GetTaxInfo200ResponseDataSchema = Schema.Struct({
  tax_indicator: Schema.String.annotate({
    description:
      'The instrument tax indicator, can be `null`, `us_1446f`, `spanish_ftt`, `uk_stamp_duty`, `hk_stamp_duty`, `french_ftt` or `italian_ftt`',
    jsonSchemaExamples: ['us_1446f'],
  }),
}).annotate({
  description: 'Tax information data containing the tax indicator for the requested instrument',
})

export type GetTaxInfo200ResponseDataSchema = Schema.Schema.Type<
  typeof GetTaxInfo200ResponseDataSchema
>

export const GetTaxInfo200ResponseSchema = Schema.Struct({
  meta: GetTaxInfo200ResponseMetaSchema,
  data: GetTaxInfo200ResponseDataSchema,
  status: Schema.String.annotate({
    description: 'The status of the request, e.g., `ok`, `error`',
    jsonSchemaExamples: ['ok'],
  }),
})

export type GetTaxInfo200ResponseSchema = Schema.Schema.Type<typeof GetTaxInfo200ResponseSchema>

export const GetTechnicalIndicators200ResponseDataValueSchema = Schema.Struct({
  enable: Schema.Boolean.annotate({
    description:
      'If the indicator is tested, approved and is recommended for use returns <code>true</code>, otherwise returns <code>false</code>',
    jsonSchemaExamples: [true],
  }),
  full_name: Schema.String.annotate({
    description: 'Full indicator name',
    jsonSchemaExamples: ['Moving Average Convergence Divergence'],
  }),
  description: Schema.String.annotate({
    description: 'Brief description of the indicator',
    jsonSchemaExamples: ['Moving Average Convergence Divergence(MACD) is ...'],
  }),
  type: Schema.String.annotate({
    description: 'Group to which indicator belongs to',
    jsonSchemaExamples: ['Momentum Indicators'],
  }),
  overlay: Schema.Boolean.annotate({
    description:
      'If indicator should be plotted over price bars returns <code>true</code>, otherwise returns <code>false</code>',
    jsonSchemaExamples: [false],
  }),
  output_values: Schema.optionalKey(TechnicalIndicatorsResponseMacdOutputValuesSchema),
  parameters: Schema.optionalKey(TechnicalIndicatorsResponseMacdParametersSchema),
  tinting: Schema.optionalKey(TechnicalIndicatorsResponseMacdTintingSchema),
})

export type GetTechnicalIndicators200ResponseDataValueSchema = Schema.Schema.Type<
  typeof GetTechnicalIndicators200ResponseDataValueSchema
>

export const GetTechnicalIndicators200ResponseSchema = Schema.Struct({
  data: Schema.Record(Schema.String, GetTechnicalIndicators200ResponseDataValueSchema).annotate({
    description: 'Map of technical indicators available at Twelve Data API',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTechnicalIndicators200ResponseSchema = Schema.Schema.Type<
  typeof GetTechnicalIndicators200ResponseSchema
>

export const GetTimeSeriesTema200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['TEMA - Triple Exponential Moving Average'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesTema200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTema200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTema200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesTema200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesTema200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTema200ResponseMetaSchema
>

export const GetTimeSeriesTema200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  tema: Schema.String.annotate({ description: 'TEMA value', jsonSchemaExamples: ['200.83136'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesTema200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTema200ResponseValuesInnerSchema
>

export const GetTimeSeriesTema200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesTema200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesTema200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesTema200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTema200ResponseSchema
>

export const GetTimeSeries200ResponseMetaSchema = Schema.Struct({
  symbol: Schema.String.annotate({
    description: 'The ticker symbol of an instrument for which data was requested.',
    jsonSchemaExamples: ['AAPL'],
  }),
  interval: Schema.String.annotate({
    description: 'The time gap between consecutive data points.',
    jsonSchemaExamples: ['1min'],
  }),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of a traded instrument.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  exchange_timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timezone of the exchange where the instrument is traded.',
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The exchange name where the instrument is traded.',
      jsonSchemaExamples: ['NASDAQ'],
    }),
  ),
  mic_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
      jsonSchemaExamples: ['XNAS'],
    }),
  ),
  type: Schema.String.annotate({
    description: 'The asset class to which the instrument belongs.',
    jsonSchemaExamples: ['Common Stock'],
  }),
}).annotate({ description: 'Json object with request general information' })

export type GetTimeSeries200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeries200ResponseMetaSchema
>

export const GetTimeSeries200ResponseSchema = Schema.Struct({
  meta: GetTimeSeries200ResponseMetaSchema,
  values: Schema.Array(TimeSeriesItemSchema).annotate({
    description: 'List of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeries200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeries200ResponseSchema
>

export const GetTimeSeriesCross200ResponseSchema = Schema.Struct({
  meta: CrossMetaSchema,
  values: Schema.Array(TimeSeriesCrossItemSchema).annotate({
    description: 'Array of time series data points',
  }),
})

export type GetTimeSeriesCross200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesCross200ResponseSchema
>

export const GetTimeSeriesTRange200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['TRANGE - True Range'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesTRange200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTRange200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTRange200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesTRange200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'json object with request general information' })

export type GetTimeSeriesTRange200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTRange200ResponseMetaSchema
>

export const GetTimeSeriesTRange200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  trange: Schema.String.annotate({ description: 'trange value', jsonSchemaExamples: ['0.404'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesTRange200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTRange200ResponseValuesInnerSchema
>

export const GetTimeSeriesTRange200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesTRange200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesTRange200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesTRange200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTRange200ResponseSchema
>

export const GetTimeSeriesTrima200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['TRIMA - Triangular Moving Average'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesTrima200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTrima200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTrima200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesTrima200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesTrima200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTrima200ResponseMetaSchema
>

export const GetTimeSeriesTrima200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  trima: Schema.String.annotate({ description: 'TRIMA value', jsonSchemaExamples: ['201.36415'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesTrima200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTrima200ResponseValuesInnerSchema
>

export const GetTimeSeriesTrima200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesTrima200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesTrima200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesTrima200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTrima200ResponseSchema
>

export const GetTimeSeriesTsf200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['TSF - Time Series Forecast'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesTsf200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTsf200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTsf200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesTsf200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesTsf200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTsf200ResponseMetaSchema
>

export const GetTimeSeriesTsf200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  tsf: Schema.String.annotate({ description: 'TSF value', jsonSchemaExamples: ['200.63858'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesTsf200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTsf200ResponseValuesInnerSchema
>

export const GetTimeSeriesTsf200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesTsf200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesTsf200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesTsf200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTsf200ResponseSchema
>

export const GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['TYPPRICE - Typical Price'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTypPrice200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesTypPrice200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTypPrice200ResponseMetaSchema
>

export const GetTimeSeriesTypPrice200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  typprice: Schema.String.annotate({
    description: 'typprice value',
    jsonSchemaExamples: ['201.05266'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesTypPrice200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTypPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesTypPrice200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesTypPrice200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesTypPrice200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesTypPrice200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesTypPrice200ResponseSchema
>

export const GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ULTOSC - Ultimate Oscillator'],
  }),
  time_period_1: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The first time period used for calculation in the indicator',
      jsonSchemaExamples: [7],
    }),
  time_period_2: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The second time period used for calculation in the indicator',
      jsonSchemaExamples: [14],
    }),
  time_period_3: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The third time period used for calculation in the indicator',
      jsonSchemaExamples: [28],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesUltOsc200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesUltOsc200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesUltOsc200ResponseMetaSchema
>

export const GetTimeSeriesUltOsc200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  ultosc: Schema.String.annotate({
    description: 'Ultimate Oscillator value',
    jsonSchemaExamples: ['25.17927'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesUltOsc200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesUltOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesUltOsc200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesUltOsc200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesUltOsc200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesUltOsc200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesUltOsc200ResponseSchema
>

export const GetTimeSeriesVar200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['VAR - Variance'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesVar200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesVar200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesVar200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesVar200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesVar200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesVar200ResponseMetaSchema
>

export const GetTimeSeriesVar200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  var: Schema.String.annotate({ description: 'VAR value', jsonSchemaExamples: ['0.18755'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesVar200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesVar200ResponseValuesInnerSchema
>

export const GetTimeSeriesVar200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesVar200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesVar200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesVar200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesVar200ResponseSchema
>

export const GetTimeSeriesVwap200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['VWAP - Volume Weighted Average Price'],
  }),
  sd_time_period: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Standard deviation time period' }),
  ),
  sd: Schema.optionalKey(Schema.Number.annotate({ description: 'Standard deviation value' })),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesVwap200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesVwap200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesVwap200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesVwap200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesVwap200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesVwap200ResponseMetaSchema
>

export const GetTimeSeriesVwap200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  vwap_lower: Schema.optionalKey(
    Schema.String.annotate({ description: 'VWAP lower value', jsonSchemaExamples: ['201.05266'] }),
  ),
  vwap: Schema.String.annotate({ description: 'VWAP value', jsonSchemaExamples: ['201.05266'] }),
  vwap_upper: Schema.optionalKey(
    Schema.String.annotate({ description: 'VWAP upper value', jsonSchemaExamples: ['201.05266'] }),
  ),
})

export type GetTimeSeriesVwap200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesVwap200ResponseValuesInnerSchema
>

export const GetTimeSeriesVwap200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesVwap200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesVwap200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesVwap200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesVwap200ResponseSchema
>

export const GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['WCLPRICE - Weighted Close Price'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWclPrice200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesWclPrice200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWclPrice200ResponseMetaSchema
>

export const GetTimeSeriesWclPrice200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  wclprice: Schema.String.annotate({
    description: 'wclprice value',
    jsonSchemaExamples: ['201.052'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesWclPrice200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWclPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesWclPrice200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesWclPrice200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesWclPrice200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesWclPrice200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWclPrice200ResponseSchema
>

export const GetTimeSeriesWillR200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['WILLR - Williams %R'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesWillR200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWillR200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWillR200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesWillR200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesWillR200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWillR200ResponseMetaSchema
>

export const GetTimeSeriesWillR200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  willr: Schema.String.annotate({
    description: 'Williams %R value',
    jsonSchemaExamples: ['-84.8916'],
  }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesWillR200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWillR200ResponseValuesInnerSchema
>

export const GetTimeSeriesWillR200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesWillR200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesWillR200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesWillR200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWillR200ResponseSchema
>

export const GetTimeSeriesWma200ResponseMetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['WMA - Weighted Moving Average'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
  time_period: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The time period used for calculation in the indicator',
      jsonSchemaExamples: [9],
    }),
}).annotate({ description: 'Technical indicator information' })

export type GetTimeSeriesWma200ResponseMetaIndicatorSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWma200ResponseMetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({
    indicator: Schema.optionalKey(GetTimeSeriesWma200ResponseMetaIndicatorSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type GetTimeSeriesWma200ResponseMetaSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWma200ResponseMetaSchema
>

export const GetTimeSeriesWma200ResponseValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2019-08-09 15:59:00'],
  }),
  wma: Schema.String.annotate({ description: 'WMA value', jsonSchemaExamples: ['201.20579'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type GetTimeSeriesWma200ResponseValuesInnerSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWma200ResponseValuesInnerSchema
>

export const GetTimeSeriesWma200ResponseSchema = Schema.Struct({
  meta: GetTimeSeriesWma200ResponseMetaSchema,
  values: Schema.Array(GetTimeSeriesWma200ResponseValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type GetTimeSeriesWma200ResponseSchema = Schema.Schema.Type<
  typeof GetTimeSeriesWma200ResponseSchema
>

export const InlineObjectSchema = Schema.Struct({
  data: Schema.Array(GetAssetsResponseItemSchema).annotate({
    description: 'List of assets with their details',
  }),
})

export type InlineObjectSchema = Schema.Schema.Type<typeof InlineObjectSchema>

export const InlineObject1Schema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Count', jsonSchemaExamples: [100] }),
  data: Schema.Array(IndexSchema).annotate({ description: 'List of indices' }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject1Schema = Schema.Schema.Type<typeof InlineObject1Schema>

export const InlineObject2ExpensesSchema = Schema.Struct({
  expense_ratio_gross: Schema.optionalKey(Schema.Number),
  expense_ratio_net: Schema.optionalKey(Schema.Number),
})

export type InlineObject2ExpensesSchema = Schema.Schema.Type<typeof InlineObject2ExpensesSchema>

export const InlineObject2MinimumsSchema = Schema.Struct({
  additional_investment: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  additional_ira_investment: Schema.optionalKey(Schema.Struct({})),
  initial_investment: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  initial_ira_investment: Schema.optionalKey(Schema.Struct({})),
})

export type InlineObject2MinimumsSchema = Schema.Schema.Type<typeof InlineObject2MinimumsSchema>

export const InlineObject2PricingSchema = Schema.Struct({
  '12_month_high': Schema.optionalKey(Schema.Number),
  '12_month_low': Schema.optionalKey(Schema.Number),
  last_month: Schema.optionalKey(Schema.Number),
  nav: Schema.optionalKey(Schema.Number),
})

export type InlineObject2PricingSchema = Schema.Schema.Type<typeof InlineObject2PricingSchema>

export const InlineObject2Schema = Schema.Struct({
  brokerages: Schema.optionalKey(Schema.Array(Schema.String)),
  expenses: Schema.optionalKey(InlineObject2ExpensesSchema),
  minimums: Schema.optionalKey(InlineObject2MinimumsSchema),
  pricing: Schema.optionalKey(InlineObject2PricingSchema),
})

export type InlineObject2Schema = Schema.Schema.Type<typeof InlineObject2Schema>

export const InlineObject3Schema = Schema.Struct({
  performance_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  return_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  risk_rating: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type InlineObject3Schema = Schema.Schema.Type<typeof InlineObject3Schema>

export const InlineObject4Schema = Schema.Struct({
  corporate_aum: Schema.optionalKey(Schema.Number),
  corporate_esg_pillars: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number)),
  score: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sustainable_investment: Schema.optionalKey(Schema.Boolean),
})

export type InlineObject4Schema = Schema.Schema.Type<typeof InlineObject4Schema>

export const InlineObject5Schema = Schema.Struct({
  calls: Schema.optionalKey(Schema.Array(OptionSideSchema)),
  puts: Schema.optionalKey(Schema.Array(OptionSideSchema)),
})

export type InlineObject5Schema = Schema.Schema.Type<typeof InlineObject5Schema>

export const InlineObject6Schema = Schema.Struct({
  dates: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type InlineObject6Schema = Schema.Schema.Type<typeof InlineObject6Schema>

export const InlineObject7Schema = Schema.Struct({
  data: Schema.Array(StockExchangeSchema),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject7Schema = Schema.Schema.Type<typeof InlineObject7Schema>

export const InlineObject8MetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ACOS - Arccosine'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['open'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type InlineObject8MetaIndicatorSchema = Schema.Schema.Type<
  typeof InlineObject8MetaIndicatorSchema
>

export const InlineObject8MetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({ indicator: Schema.optionalKey(InlineObject8MetaIndicatorSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type InlineObject8MetaSchema = Schema.Schema.Type<typeof InlineObject8MetaSchema>

export const InlineObject8ValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-05-30 02:08:00'],
  }),
  acos: Schema.String.annotate({ description: 'ACOS value', jsonSchemaExamples: ['12.345'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type InlineObject8ValuesInnerSchema = Schema.Schema.Type<
  typeof InlineObject8ValuesInnerSchema
>

export const InlineObject8Schema = Schema.Struct({
  meta: InlineObject8MetaSchema,
  values: Schema.Array(InlineObject8ValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject8Schema = Schema.Schema.Type<typeof InlineObject8Schema>

export const InlineObject9MetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ASIN - Arcsine'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type InlineObject9MetaIndicatorSchema = Schema.Schema.Type<
  typeof InlineObject9MetaIndicatorSchema
>

export const InlineObject9MetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({ indicator: Schema.optionalKey(InlineObject9MetaIndicatorSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type InlineObject9MetaSchema = Schema.Schema.Type<typeof InlineObject9MetaSchema>

export const InlineObject9ValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-05-29 16:05:00'],
  }),
  asin: Schema.String.annotate({ description: 'ASIN value', jsonSchemaExamples: ['12.345'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type InlineObject9ValuesInnerSchema = Schema.Schema.Type<
  typeof InlineObject9ValuesInnerSchema
>

export const InlineObject9Schema = Schema.Struct({
  meta: InlineObject9MetaSchema,
  values: Schema.Array(InlineObject9ValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject9Schema = Schema.Schema.Type<typeof InlineObject9Schema>

export const InlineObject10MetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['ATAN - Arctan'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type InlineObject10MetaIndicatorSchema = Schema.Schema.Type<
  typeof InlineObject10MetaIndicatorSchema
>

export const InlineObject10MetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({ indicator: Schema.optionalKey(InlineObject10MetaIndicatorSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type InlineObject10MetaSchema = Schema.Schema.Type<typeof InlineObject10MetaSchema>

export const InlineObject10ValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-05-29 16:52:00'],
  }),
  atan: Schema.String.annotate({ description: 'ATAN value', jsonSchemaExamples: ['1.57079'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type InlineObject10ValuesInnerSchema = Schema.Schema.Type<
  typeof InlineObject10ValuesInnerSchema
>

export const InlineObject10Schema = Schema.Struct({
  meta: InlineObject10MetaSchema,
  values: Schema.Array(InlineObject10ValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject10Schema = Schema.Schema.Type<typeof InlineObject10Schema>

export const InlineObject11MetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['COS - Cosine'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type InlineObject11MetaIndicatorSchema = Schema.Schema.Type<
  typeof InlineObject11MetaIndicatorSchema
>

export const InlineObject11MetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({ indicator: Schema.optionalKey(InlineObject11MetaIndicatorSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type InlineObject11MetaSchema = Schema.Schema.Type<typeof InlineObject11MetaSchema>

export const InlineObject11ValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-05-29 16:55:00'],
  }),
  cos: Schema.String.annotate({ description: 'COS value', jsonSchemaExamples: ['-0.25043722'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type InlineObject11ValuesInnerSchema = Schema.Schema.Type<
  typeof InlineObject11ValuesInnerSchema
>

export const InlineObject11Schema = Schema.Struct({
  meta: InlineObject11MetaSchema,
  values: Schema.Array(InlineObject11ValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject11Schema = Schema.Schema.Type<typeof InlineObject11Schema>

export const InlineObject12MetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['COSH - Hyperbolic Cosine'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type InlineObject12MetaIndicatorSchema = Schema.Schema.Type<
  typeof InlineObject12MetaIndicatorSchema
>

export const InlineObject12MetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({ indicator: Schema.optionalKey(InlineObject12MetaIndicatorSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type InlineObject12MetaSchema = Schema.Schema.Type<typeof InlineObject12MetaSchema>

export const InlineObject12ValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-05-29 17:01:00'],
  }),
  cosh: Schema.String.annotate({ description: 'COSH value', jsonSchemaExamples: ['+Inf'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type InlineObject12ValuesInnerSchema = Schema.Schema.Type<
  typeof InlineObject12ValuesInnerSchema
>

export const InlineObject12Schema = Schema.Struct({
  meta: InlineObject12MetaSchema,
  values: Schema.Array(InlineObject12ValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject12Schema = Schema.Schema.Type<typeof InlineObject12Schema>

export const InlineObject13MetaIndicatorSchema = Schema.Struct({
  ma_type: Schema.optionalKey(Schema.String),
  max_period: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  min_period: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  periods: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  series_type: Schema.optionalKey(Schema.String),
})

export type InlineObject13MetaIndicatorSchema = Schema.Schema.Type<
  typeof InlineObject13MetaIndicatorSchema
>

export const InlineObject13MetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({ indicator: Schema.optionalKey(InlineObject13MetaIndicatorSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type InlineObject13MetaSchema = Schema.Schema.Type<typeof InlineObject13MetaSchema>

export const InlineObject13ValuesInnerSchema = Schema.Struct({
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
  datetime: Schema.optionalKey(Schema.String),
  mavp: Schema.optionalKey(Schema.String),
})

export type InlineObject13ValuesInnerSchema = Schema.Schema.Type<
  typeof InlineObject13ValuesInnerSchema
>

export const InlineObject13Schema = Schema.Struct({
  meta: Schema.optionalKey(InlineObject13MetaSchema),
  values: Schema.optionalKey(Schema.Array(InlineObject13ValuesInnerSchema)),
})

export type InlineObject13Schema = Schema.Schema.Type<typeof InlineObject13Schema>

export const InlineObject14MetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['SIN - Sine'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type InlineObject14MetaIndicatorSchema = Schema.Schema.Type<
  typeof InlineObject14MetaIndicatorSchema
>

export const InlineObject14MetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({ indicator: Schema.optionalKey(InlineObject14MetaIndicatorSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type InlineObject14MetaSchema = Schema.Schema.Type<typeof InlineObject14MetaSchema>

export const InlineObject14ValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-05-29 17:05:00'],
  }),
  sin: Schema.String.annotate({ description: 'SIN value', jsonSchemaExamples: ['-0.87641625'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type InlineObject14ValuesInnerSchema = Schema.Schema.Type<
  typeof InlineObject14ValuesInnerSchema
>

export const InlineObject14Schema = Schema.Struct({
  meta: InlineObject14MetaSchema,
  values: Schema.Array(InlineObject14ValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject14Schema = Schema.Schema.Type<typeof InlineObject14Schema>

export const InlineObject15MetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['SINH - Hyperbolic Sine'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type InlineObject15MetaIndicatorSchema = Schema.Schema.Type<
  typeof InlineObject15MetaIndicatorSchema
>

export const InlineObject15MetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({ indicator: Schema.optionalKey(InlineObject15MetaIndicatorSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type InlineObject15MetaSchema = Schema.Schema.Type<typeof InlineObject15MetaSchema>

export const InlineObject15ValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-05-29 17:08:00'],
  }),
  sinh: Schema.String.annotate({ description: 'SINH value', jsonSchemaExamples: ['+Inf'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type InlineObject15ValuesInnerSchema = Schema.Schema.Type<
  typeof InlineObject15ValuesInnerSchema
>

export const InlineObject15Schema = Schema.Struct({
  meta: InlineObject15MetaSchema,
  values: Schema.Array(InlineObject15ValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject15Schema = Schema.Schema.Type<typeof InlineObject15Schema>

export const InlineObject16MetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['TAN - Tangent'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type InlineObject16MetaIndicatorSchema = Schema.Schema.Type<
  typeof InlineObject16MetaIndicatorSchema
>

export const InlineObject16MetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({ indicator: Schema.optionalKey(InlineObject16MetaIndicatorSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type InlineObject16MetaSchema = Schema.Schema.Type<typeof InlineObject16MetaSchema>

export const InlineObject16ValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-05-29 13:12:00'],
  }),
  tan: Schema.String.annotate({ description: 'TAN value', jsonSchemaExamples: ['-1.29151'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type InlineObject16ValuesInnerSchema = Schema.Schema.Type<
  typeof InlineObject16ValuesInnerSchema
>

export const InlineObject16Schema = Schema.Struct({
  meta: InlineObject16MetaSchema,
  values: Schema.Array(InlineObject16ValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject16Schema = Schema.Schema.Type<typeof InlineObject16Schema>

export const InlineObject17MetaIndicatorSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the technical indicator',
    jsonSchemaExamples: ['TANH - Hyperbolic Tangent'],
  }),
  series_type: Schema.String.annotate({
    description: 'Price type on which technical indicator is calculated',
    jsonSchemaExamples: ['close'],
  }),
}).annotate({ description: 'Technical indicator information' })

export type InlineObject17MetaIndicatorSchema = Schema.Schema.Type<
  typeof InlineObject17MetaIndicatorSchema
>

export const InlineObject17MetaSchema = (() => {
  const M0 = TimeSeriesIndicatorMetaSchema
  const M1 = Schema.Struct({ indicator: Schema.optionalKey(InlineObject17MetaIndicatorSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Json object with request general information' })

export type InlineObject17MetaSchema = Schema.Schema.Type<typeof InlineObject17MetaSchema>

export const InlineObject17ValuesInnerSchema = Schema.Struct({
  datetime: Schema.String.annotate({
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
    jsonSchemaExamples: ['2025-05-29 13:16:00'],
  }),
  tanh: Schema.String.annotate({ description: 'TANH value', jsonSchemaExamples: ['1'] }),
  open: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73500'],
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.86000'],
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.73000'],
    }),
  ),
  close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['148.85001'],
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      jsonSchemaExamples: ['624277'],
    }),
  ),
})

export type InlineObject17ValuesInnerSchema = Schema.Schema.Type<
  typeof InlineObject17ValuesInnerSchema
>

export const InlineObject17Schema = Schema.Struct({
  meta: InlineObject17MetaSchema,
  values: Schema.Array(InlineObject17ValuesInnerSchema).annotate({
    description: 'Array of time series data points',
  }),
  status: Schema.String.annotate({ description: 'Response status', jsonSchemaExamples: ['ok'] }),
})

export type InlineObject17Schema = Schema.Schema.Type<typeof InlineObject17Schema>

export const IntervalEnumSchema = Schema.Literals([
  '1min',
  '5min',
  '15min',
  '30min',
  '45min',
  '1h',
  '2h',
  '4h',
  '8h',
  '1day',
  '1week',
  '1month',
])

export type IntervalEnumSchema = Schema.Schema.Type<typeof IntervalEnumSchema>

export const TypeEnumSchema = Schema.Literals([
  'American Depositary Receipt',
  'Bond',
  'Bond Fund',
  'Closed-end Fund',
  'Common Stock',
  'Depositary Receipt',
  'Digital Currency',
  'ETF',
  'Exchange-Traded Note',
  'Global Depositary Receipt',
  'Limited Partnership',
  'Mutual Fund',
  'Physical Currency',
  'Preferred Stock',
  'REIT',
  'Right',
  'Structured Product',
  'Trust',
  'Unit',
  'Warrant',
])

export type TypeEnumSchema = Schema.Schema.Type<typeof TypeEnumSchema>

export const OrderEnumSchema = Schema.Literals(['asc', 'desc']).pipe(
  Schema.withDecodingDefault(Effect.succeed('desc')),
)

export type OrderEnumSchema = Schema.Schema.Type<typeof OrderEnumSchema>

export const FormatEnumSchema = Schema.Literals(['JSON', 'CSV']).pipe(
  Schema.withDecodingDefault(Effect.succeed('JSON')),
)

export type FormatEnumSchema = Schema.Schema.Type<typeof FormatEnumSchema>

export const AdjustEnumSchema = Schema.Literals(['all', 'splits', 'dividends', 'none']).pipe(
  Schema.withDecodingDefault(Effect.succeed('splits')),
)

export type AdjustEnumSchema = Schema.Schema.Type<typeof AdjustEnumSchema>

export const SeriesTypeEnumSchema = Schema.Literals([
  'close',
  'open',
  'high',
  'low',
  'volume',
]).pipe(Schema.withDecodingDefault(Effect.succeed('open')))

export type SeriesTypeEnumSchema = Schema.Schema.Type<typeof SeriesTypeEnumSchema>

export const RatingChangeEnumSchema = Schema.Literals([
  'Maintains',
  'Upgrade',
  'Downgrade',
  'Initiates',
  'Reiterates',
])

export type RatingChangeEnumSchema = Schema.Schema.Type<typeof RatingChangeEnumSchema>

export const MaTypeEnumSchema = Schema.Literals([
  'SMA',
  'EMA',
  'WMA',
  'DEMA',
  'TEMA',
  'TRIMA',
  'KAMA',
  'MAMA',
  'T3MA',
]).pipe(Schema.withDecodingDefault(Effect.succeed('SMA')))

export type MaTypeEnumSchema = Schema.Schema.Type<typeof MaTypeEnumSchema>

export const PeriodEnumSchema = Schema.Literals(['annual', 'quarterly']).pipe(
  Schema.withDecodingDefault(Effect.succeed('annual')),
)

export type PeriodEnumSchema = Schema.Schema.Type<typeof PeriodEnumSchema>

export const RangeEnumSchema = Schema.Literals([
  'last',
  'next',
  '1m',
  '3m',
  '6m',
  'ytd',
  '1y',
  '2y',
  '5y',
  'full',
]).pipe(Schema.withDecodingDefault(Effect.succeed('last')))

export type RangeEnumSchema = Schema.Schema.Type<typeof RangeEnumSchema>

export const PeriodEarningsEnumSchema = Schema.Literals(['latest', 'next'])

export type PeriodEarningsEnumSchema = Schema.Schema.Type<typeof PeriodEarningsEnumSchema>

export const EndpointEnumSchema = Schema.Literals([
  'price_target',
  'recommendations',
  'statistics',
  'insider_transactions',
  'profile',
  'mutual_funds_world_summary',
  'mutual_funds_world',
  'institutional_holders',
  'analyst_rating',
  'income_statement',
  'income_statement_quarterly',
  'cash_flow',
  'cash_flow_quarterly',
  'balance_sheet',
  'balance_sheet_quarterly',
  'mutual_funds_list',
  'mutual_funds_world_sustainability',
  'mutual_funds_world_summary',
  'mutual_funds_world_risk',
  'mutual_funds_world_purchase_info',
  'mutual_funds_world_composition',
  'mutual_funds_world_performance',
  'mutual_funds_world',
  'etfs_list',
  'etfs_world',
  'etfs_world_summary',
  'etfs_world_performance',
  'etfs_world_risk',
  'etfs_world_composition',
  'dividends',
  'splits',
  'money_market_funds_world',
])

export type EndpointEnumSchema = Schema.Schema.Type<typeof EndpointEnumSchema>

export const MarketEnumSchema = Schema.Literals([
  'stocks',
  'etf',
  'mutual_funds',
  'forex',
  'crypto',
])

export type MarketEnumSchema = Schema.Schema.Type<typeof MarketEnumSchema>

export const DirectionEnumSchema = Schema.Literals(['gainers', 'losers']).pipe(
  Schema.withDecodingDefault(Effect.succeed('gainers')),
)

export type DirectionEnumSchema = Schema.Schema.Type<typeof DirectionEnumSchema>

export const FormatMoneyMarketFundsListEnumSchema = Schema.Literals(['json', 'csv']).pipe(
  Schema.withDecodingDefault(Effect.succeed('json')),
)

export type FormatMoneyMarketFundsListEnumSchema = Schema.Schema.Type<
  typeof FormatMoneyMarketFundsListEnumSchema
>

export const SourceEnumSchema = Schema.Literals(['ofac', 'uk', 'eu', 'au'])

export type SourceEnumSchema = Schema.Schema.Type<typeof SourceEnumSchema>

export const RangeSplitsEnumSchema = Schema.Literals([
  'last',
  '1m',
  '3m',
  '6m',
  'ytd',
  '1y',
  '2y',
  '5y',
  'full',
]).pipe(Schema.withDecodingDefault(Effect.succeed('last')))

export type RangeSplitsEnumSchema = Schema.Schema.Type<typeof RangeSplitsEnumSchema>

export const SeriesTypeStochrsiEnumSchema = Schema.Literals(['open', 'high', 'low', 'close']).pipe(
  Schema.withDecodingDefault(Effect.succeed('close')),
)

export type SeriesTypeStochrsiEnumSchema = Schema.Schema.Type<typeof SeriesTypeStochrsiEnumSchema>

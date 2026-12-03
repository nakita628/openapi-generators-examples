import { type } from 'arktype'

export const LedgerDecimalSchema = type({
  value: type('number').describe('Amount value (always positive).'),
  type: "'DEBIT' | 'CREDIT'",
})

export type LedgerDecimalSchema = typeof LedgerDecimalSchema.infer

export const AccountSchema = type({
  'code?': 'string | null',
  name: 'string',
  class: "'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE'",
  type: type('string').describe(
    "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
  ),
  status: "'ACTIVE' | 'ARCHIVED' | 'DELETED'",
  systemAccountCode: type('string').describe(
    'System account code, or `NONE` if the account has no system account code.',
  ),
})

export type AccountSchema = typeof AccountSchema.infer

export const AccountBalanceSchema = type({
  accountId: type('string.uuid').describe('The account this balance is for.'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date this balance applies to (YYYY-MM-DD).'),
  balance: LedgerDecimalSchema,
  signedBalance: type('number').describe(
    'Balance as a signed number (positive for debit, negative for credit).',
  ),
  account: AccountSchema,
})

export type AccountBalanceSchema = typeof AccountBalanceSchema.infer

export const AccountBalancesResponseSchema = type({
  accountBalances: type(AccountBalanceSchema).array(),
})

export type AccountBalancesResponseSchema = typeof AccountBalancesResponseSchema.infer

export const ProblemDetailsSchema = type({
  'type?': type('string').describe('URI reference identifying the problem type.'),
  title: type('string').describe('Short, human-readable summary.'),
  status: type('number.integer').describe('HTTP status code.'),
  'detail?': type('string').describe('Detailed explanation of the problem.'),
  'instance?': type('string').describe('URI reference identifying the specific occurrence.'),
}).describe('Problem details for HTTP APIs, in the style of RFC 7807.')

export type ProblemDetailsSchema = typeof ProblemDetailsSchema.infer

export const AccountingDateRangeSchema = type({
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type AccountingDateRangeSchema = typeof AccountingDateRangeSchema.infer

export const AccountMovementSchema = type({
  accountId: type('string.uuid').describe('The account this movement is for.'),
  dateRange: AccountingDateRangeSchema,
  debits: type('number').describe('Total debits posted to this account within the date range.'),
  credits: type('number').describe('Total credits posted to this account within the date range.'),
  movement: LedgerDecimalSchema,
  signedMovement: type('number').describe(
    'Movement as a signed number (positive for debit, negative for credit).',
  ),
  'taxDebits?': type('number').describe(
    'Total tax debits within the date range. Omitted from the response when tax values are not available.',
  ),
  'taxCredits?': type('number').describe(
    'Total tax credits within the date range. Omitted from the response when tax values are not available.',
  ),
  'signedTaxMovement?': type('number').describe(
    'Tax movement as a signed number (positive for debit, negative for credit). Omitted from the response when tax values are not available.',
  ),
  account: AccountSchema,
})

export type AccountMovementSchema = typeof AccountMovementSchema.infer

export const AccountMovementsResponseSchema = type({
  accountMovements: type(AccountMovementSchema).array(),
})

export type AccountMovementsResponseSchema = typeof AccountMovementsResponseSchema.infer

export const TransactionAccountSchema = type({
  id: 'string.uuid',
  'code?': 'string | null',
  name: 'string',
  class: "'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE'",
  type: type('string').describe(
    "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
  ),
  status: "'ACTIVE' | 'ARCHIVED' | 'DELETED'",
  systemAccountCode: type('string').describe(
    'System account code, or `NONE` if the account has no system account code.',
  ),
})

export type TransactionAccountSchema = typeof TransactionAccountSchema.infer

export const LineSourceSchema = type({
  'documentId?': 'string.uuid | null',
  'documentType?': 'string | null',
  'eventType?': 'string | null',
  'contactId?': 'string.uuid | null',
  'contactName?': 'string | null',
  'reference?': 'string | null',
}).describe(
  'The originating document/event for this transaction line. Always present; its fields are null when the source is unknown.',
)

export type LineSourceSchema = typeof LineSourceSchema.infer

export const LineTaxRateSchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  'percentage?': 'number | null',
}).describe(
  'The tax rate applied to this transaction line. Always present; its fields are null when no tax rate applies.',
)

export type LineTaxRateSchema = typeof LineTaxRateSchema.infer

export const TrackingItemDetailsSchema = type({
  categoryName: 'string',
  optionId: 'string.uuid',
  optionName: 'string',
})

export type TrackingItemDetailsSchema = typeof TrackingItemDetailsSchema.infer

export const AccountTransactionLineSchema = type({
  journalNumber: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique journal number for this transaction.'),
  journalDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Accounting date of the transaction (YYYY-MM-DD).'),
  description: type('string').describe(
    'Line description, falling back to the journal narration. Empty if neither is set.',
  ),
  account: TransactionAccountSchema,
  netAmount: LedgerDecimalSchema,
  'signedNetAmount?': type('number').describe(
    'Net amount as a signed number (positive for debit, negative for credit).',
  ),
  'taxAmount?': LedgerDecimalSchema,
  'signedTaxAmount?': type('number').describe(
    'Tax amount as a signed number (positive for debit, negative for credit).',
  ),
  source: LineSourceSchema,
  taxRate: LineTaxRateSchema,
  'trackingCategories?': type({ '[string]': TrackingItemDetailsSchema }).describe(
    'Present only when `include=trackingCategories` was requested, and omitted otherwise. Keys are\ntracking category IDs (UUIDs); values describe the selected tracking option. The object is empty\nwhen the line has no tracking.\n',
  ),
})

export type AccountTransactionLineSchema = typeof AccountTransactionLineSchema.infer

export const AccountTransactionsResponseSchema = type({
  currencyCode: type('string').describe("Organisation's base currency code (ISO 4217)."),
  maxJournalNumber: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Maximum journal number included in this result set. Captured at the first\nrequest and held constant across all pages for consistency.\n',
    ),
  lines: type(AccountTransactionLineSchema)
    .array()
    .describe('Transaction lines for this page (max 200).'),
  'pagination?': type(
    type({
      pageSize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      nextToken: type('string').describe(
        'Opaque continuation token for the next page. Send it as the `token` query parameter to retrieve the next page.',
      ),
    }),
  )
    .or('null')
    .describe('Pagination metadata. `null` on the last page, including when there are no results.'),
})

export type AccountTransactionsResponseSchema = typeof AccountTransactionsResponseSchema.infer

export const FieldProblemSchema = type({
  'fieldName?': type('string | null').describe(
    'The name of the offending parameter, or an empty string when the failure is not tied to one parameter.',
  ),
  'type?': 'string | null',
  'title?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'detail?': 'string | null',
  'instance?': 'string | null',
}).describe('A single validation failure.')

export type FieldProblemSchema = typeof FieldProblemSchema.infer

export const ValidationProblemSchema = type({
  'type?': type('string').describe('URI reference identifying the problem type.'),
  'title?': type('string').describe('Short, human-readable summary.'),
  'status?': type('number.integer').describe('HTTP status code.'),
  'detail?': type('string').describe('Detailed explanation of the problem.'),
  'instance?': type('string').describe('URI reference identifying the specific occurrence.'),
  'fieldValidationErrors?': type(FieldProblemSchema).array(),
}).describe('Returned with `400 Bad Request` when the request fails validation.')

export type ValidationProblemSchema = typeof ValidationProblemSchema.infer

export const GatewayProblemSchema = type({
  'Type?': 'string | null',
  Title: 'string',
  Status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Detail?': 'string',
  'Instance?': type('string').describe(
    'The correlation ID of the request, also returned in the `Xero-Correlation-Id` header.',
  ),
  'Extensions?': 'unknown',
}).describe(
  'Error body produced by the Xero API gateway (authentication, authorisation and tenant checks). Note the PascalCase property names.',
)

export type GatewayProblemSchema = typeof GatewayProblemSchema.infer

import { Schema, SchemaTransformation } from 'effect'

export const LedgerDecimalSchema = Schema.Struct({
  value: Schema.Number.annotate({ description: 'Amount value (always positive).' }),
  type: Schema.Literals(['DEBIT', 'CREDIT']),
})

export type LedgerDecimalSchema = Schema.Schema.Type<typeof LedgerDecimalSchema>

export const AccountSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.String,
  class: Schema.Literals(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']),
  type: Schema.String.annotate({
    description:
      "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
  }),
  status: Schema.Literals(['ACTIVE', 'ARCHIVED', 'DELETED']),
  systemAccountCode: Schema.String.annotate({
    description: 'System account code, or `NONE` if the account has no system account code.',
  }),
})

export type AccountSchema = Schema.Schema.Type<typeof AccountSchema>

export const AccountBalanceSchema = Schema.Struct({
  accountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The account this balance is for.',
  }),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date this balance applies to (YYYY-MM-DD).' }),
  balance: LedgerDecimalSchema,
  signedBalance: Schema.Number.annotate({
    description: 'Balance as a signed number (positive for debit, negative for credit).',
  }),
  account: AccountSchema,
})

export type AccountBalanceSchema = Schema.Schema.Type<typeof AccountBalanceSchema>

export const AccountBalancesResponseSchema = Schema.Struct({
  accountBalances: Schema.Array(AccountBalanceSchema),
})

export type AccountBalancesResponseSchema = Schema.Schema.Type<typeof AccountBalancesResponseSchema>

export const ProblemDetailsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI reference identifying the problem type.' }),
  ),
  title: Schema.String.annotate({ description: 'Short, human-readable summary.' }),
  status: Schema.Number.check(Schema.isInt()).annotate({ description: 'HTTP status code.' }),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed explanation of the problem.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI reference identifying the specific occurrence.' }),
  ),
}).annotate({ description: 'Problem details for HTTP APIs, in the style of RFC 7807.' })

export type ProblemDetailsSchema = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const AccountingDateRangeSchema = Schema.Struct({
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
})

export type AccountingDateRangeSchema = Schema.Schema.Type<typeof AccountingDateRangeSchema>

export const AccountMovementSchema = Schema.Struct({
  accountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The account this movement is for.',
  }),
  dateRange: AccountingDateRangeSchema,
  debits: Schema.Number.annotate({
    description: 'Total debits posted to this account within the date range.',
  }),
  credits: Schema.Number.annotate({
    description: 'Total credits posted to this account within the date range.',
  }),
  movement: LedgerDecimalSchema,
  signedMovement: Schema.Number.annotate({
    description: 'Movement as a signed number (positive for debit, negative for credit).',
  }),
  taxDebits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total tax debits within the date range. Omitted from the response when tax values are not available.',
    }),
  ),
  taxCredits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total tax credits within the date range. Omitted from the response when tax values are not available.',
    }),
  ),
  signedTaxMovement: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Tax movement as a signed number (positive for debit, negative for credit). Omitted from the response when tax values are not available.',
    }),
  ),
  account: AccountSchema,
})

export type AccountMovementSchema = Schema.Schema.Type<typeof AccountMovementSchema>

export const AccountMovementsResponseSchema = Schema.Struct({
  accountMovements: Schema.Array(AccountMovementSchema),
})

export type AccountMovementsResponseSchema = Schema.Schema.Type<
  typeof AccountMovementsResponseSchema
>

export const TransactionAccountSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.String,
  class: Schema.Literals(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']),
  type: Schema.String.annotate({
    description:
      "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
  }),
  status: Schema.Literals(['ACTIVE', 'ARCHIVED', 'DELETED']),
  systemAccountCode: Schema.String.annotate({
    description: 'System account code, or `NONE` if the account has no system account code.',
  }),
})

export type TransactionAccountSchema = Schema.Schema.Type<typeof TransactionAccountSchema>

export const LineSourceSchema = Schema.Struct({
  documentId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  documentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  eventType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contactId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  contactName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  reference: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({
  description:
    'The originating document/event for this transaction line. Always present; its fields are null when the source is unknown.',
})

export type LineSourceSchema = Schema.Schema.Type<typeof LineSourceSchema>

export const LineTaxRateSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  percentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({
  description:
    'The tax rate applied to this transaction line. Always present; its fields are null when no tax rate applies.',
})

export type LineTaxRateSchema = Schema.Schema.Type<typeof LineTaxRateSchema>

export const TrackingItemDetailsSchema = Schema.Struct({
  categoryName: Schema.String,
  optionId: Schema.String.check(Schema.isUUID()),
  optionName: Schema.String,
})

export type TrackingItemDetailsSchema = Schema.Schema.Type<typeof TrackingItemDetailsSchema>

export const AccountTransactionLineSchema = Schema.Struct({
  journalNumber: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Unique journal number for this transaction.' }),
  journalDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Accounting date of the transaction (YYYY-MM-DD).' }),
  description: Schema.String.annotate({
    description:
      'Line description, falling back to the journal narration. Empty if neither is set.',
  }),
  account: TransactionAccountSchema,
  netAmount: LedgerDecimalSchema,
  signedNetAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net amount as a signed number (positive for debit, negative for credit).',
    }),
  ),
  taxAmount: Schema.optionalKey(LedgerDecimalSchema),
  signedTaxAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Tax amount as a signed number (positive for debit, negative for credit).',
    }),
  ),
  source: LineSourceSchema,
  taxRate: LineTaxRateSchema,
  trackingCategories: Schema.optionalKey(
    Schema.Record(Schema.String, TrackingItemDetailsSchema).annotate({
      description:
        'Present only when `include=trackingCategories` was requested, and omitted otherwise. Keys are\ntracking category IDs (UUIDs); values describe the selected tracking option. The object is empty\nwhen the line has no tracking.\n',
    }),
  ),
})

export type AccountTransactionLineSchema = Schema.Schema.Type<typeof AccountTransactionLineSchema>

export const AccountTransactionsResponseSchema = Schema.Struct({
  currencyCode: Schema.String.annotate({
    description: "Organisation's base currency code (ISO 4217).",
    jsonSchemaExamples: ['USD'],
  }),
  maxJournalNumber: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
        'Maximum journal number included in this result set. Captured at the first\nrequest and held constant across all pages for consistency.\n',
      jsonSchemaExamples: [546],
    }),
  lines: Schema.Array(AccountTransactionLineSchema).annotate({
    description: 'Transaction lines for this page (max 200).',
  }),
  pagination: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        pageSize: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [200] }),
        nextToken: Schema.String.annotate({
          description:
            'Opaque continuation token for the next page. Send it as the `token` query parameter to retrieve the next page.',
          jsonSchemaExamples: ['ZXhhbXBsZS1jb250aW51YXRpb24tdG9rZW4'],
        }),
      }),
    ).annotate({
      description:
        'Pagination metadata. `null` on the last page, including when there are no results.',
    }),
  ),
})

export type AccountTransactionsResponseSchema = Schema.Schema.Type<
  typeof AccountTransactionsResponseSchema
>

export const FieldProblemSchema = Schema.Struct({
  fieldName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the offending parameter, or an empty string when the failure is not tied to one parameter.',
    }),
  ),
  type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
  instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'A single validation failure.' })

export type FieldProblemSchema = Schema.Schema.Type<typeof FieldProblemSchema>

export const ValidationProblemSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI reference identifying the problem type.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short, human-readable summary.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'HTTP status code.' }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed explanation of the problem.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI reference identifying the specific occurrence.' }),
  ),
  fieldValidationErrors: Schema.optionalKey(Schema.Array(FieldProblemSchema)),
}).annotate({ description: 'Returned with `400 Bad Request` when the request fails validation.' })

export type ValidationProblemSchema = Schema.Schema.Type<typeof ValidationProblemSchema>

export const GatewayProblemSchema = Schema.Struct({
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Title: Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
  Status: Schema.Number.check(Schema.isInt32()),
  Detail: Schema.optionalKey(Schema.String),
  Instance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The correlation ID of the request, also returned in the `Xero-Correlation-Id` header.',
    }),
  ),
  Extensions: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
}).annotate({
  description:
    'Error body produced by the Xero API gateway (authentication, authorisation and tenant checks). Note the PascalCase property names.',
})

export type GatewayProblemSchema = Schema.Schema.Type<typeof GatewayProblemSchema>

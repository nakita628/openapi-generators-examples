import * as v from 'valibot'

export const AccountV2StatusEnumSchema = v.picklist([
  'DISCOVERED',
  'PROCESSING',
  'READY',
  'ERROR',
  'SUSPENDED',
])

export type AccountV2StatusEnumSchema = v.InferOutput<typeof AccountV2StatusEnumSchema>

export const AccountV2Schema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date & time at which the account object was created.'),
        v.metadata({ readOnly: true }),
      ),
      iban: v.pipe(v.string(), v.description('The Account IBAN'), v.metadata({ readOnly: true })),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of this Account, used to refer to this account in other API calls.'),
        v.metadata({ readOnly: true }),
      ),
      institution_id: v.pipe(
        v.string(),
        v.description('The ASPSP associated with this account.'),
        v.metadata({ readOnly: true }),
      ),
      last_accessed: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date & time at which the account object was last accessed.'),
        v.metadata({ readOnly: true }),
      ),
      owner_name: v.pipe(
        v.string(),
        v.description('The name of the account owner.'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        AccountV2StatusEnumSchema,
        v.description('The processing status of this account.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('AccountV2Serializer.'),
)

export type AccountV2Schema = v.InferOutput<typeof AccountV2Schema>

export const AddressCountryEnumSchema = v.picklist([
  'AT',
  'BE',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'FR',
  'DE',
  'GR',
  'HU',
  'IS',
  'IE',
  'IT',
  'LV',
  'LI',
  'LT',
  'LU',
  'MT',
  'NL',
  'NO',
  'PL',
  'PT',
  'RO',
  'SK',
  'SI',
  'ES',
  'SE',
  'GB',
])

export type AddressCountryEnumSchema = v.InferOutput<typeof AddressCountryEnumSchema>

export const CountryEnumSchema = v.picklist([
  'AT',
  'BE',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'FR',
  'DE',
  'GR',
  'HU',
  'IS',
  'IE',
  'IT',
  'LV',
  'LI',
  'LT',
  'LU',
  'MT',
  'NL',
  'NO',
  'PL',
  'PT',
  'RO',
  'SK',
  'SI',
  'ES',
  'SE',
  'GB',
])

export type CountryEnumSchema = v.InferOutput<typeof CountryEnumSchema>

export const TypeEnumSchema = v.picklist(['IBAN', 'SCAN'])

export type TypeEnumSchema = v.InferOutput<typeof TypeEnumSchema>

export const CreditorAccountSchema = v.pipe(
  v.object({
    account: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('Creditor account type identifier'),
    ),
    address_country: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2)),
        v.description('Creditor account address country'),
      ),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3)),
      v.description('Creditor account currency'),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique entry ID'),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.pipe(v.pipe(v.string(), v.maxCodePoints(70)), v.description('Creditor account name')),
    type: v.pipe(v.optional(TypeEnumSchema, 'IBAN'), v.description('Creditor account type')),
  }),
  v.description('Creditor account read serializer.'),
)

export type CreditorAccountSchema = v.InferOutput<typeof CreditorAccountSchema>

export const CreditorAccountWriteSchema = v.pipe(
  v.object({
    account: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('Creditor account type identifier'),
    ),
    address_country: v.optional(AddressCountryEnumSchema),
    address_street: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(140)),
        v.description('Creditor account address street'),
      ),
    ),
    agent: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Creditor account BICFI Identifier'),
      ),
    ),
    agent_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(140)),
        v.description('Creditor account agent name'),
      ),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3)),
      v.description('Creditor account currency'),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique entry ID'),
        v.metadata({ readOnly: true }),
      ),
    ),
    institution_id: v.optional(
      v.pipe(v.string(), v.description('an Institution ID for this CreditorAccount')),
    ),
    name: v.pipe(v.pipe(v.string(), v.maxCodePoints(70)), v.description('Creditor account name')),
    post_code: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(30)),
        v.description('Creditor account address post code'),
      ),
    ),
    type: v.pipe(v.optional(TypeEnumSchema, 'IBAN'), v.description('Creditor account type')),
  }),
  v.description('Creditor account write serializer.'),
)

export type CreditorAccountWriteSchema = v.InferOutput<typeof CreditorAccountWriteSchema>

export const CreditorAccountWriteRequestSchema = v.pipe(
  v.object({
    account: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('Creditor account type identifier'),
    ),
    address_country: v.optional(AddressCountryEnumSchema),
    address_street: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(140)),
        v.description('Creditor account address street'),
      ),
    ),
    agent: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Creditor account BICFI Identifier'),
      ),
    ),
    agent_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(140)),
        v.description('Creditor account agent name'),
      ),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3)),
      v.description('Creditor account currency'),
    ),
    institution_id: v.optional(
      v.pipe(v.string(), v.description('an Institution ID for this CreditorAccount')),
    ),
    name: v.pipe(v.pipe(v.string(), v.maxCodePoints(70)), v.description('Creditor account name')),
    post_code: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(30)),
        v.description('Creditor account address post code'),
      ),
    ),
    type: v.pipe(v.optional(TypeEnumSchema, 'IBAN'), v.description('Creditor account type')),
  }),
  v.description('Creditor account write serializer.'),
)

export type CreditorAccountWriteRequestSchema = v.InferOutput<
  typeof CreditorAccountWriteRequestSchema
>

export const DebtorAccountWriteSchema = v.pipe(
  v.object({
    account: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Debtor account type identifier'),
      ),
    ),
    address_country: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2)),
        v.description('Debtor account address country'),
      ),
    ),
    address_street: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(140)),
        v.description('Debtor account address street'),
      ),
    ),
    currency: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(3)), v.description('Debtor account currency')),
    ),
    name: v.pipe(v.pipe(v.string(), v.maxCodePoints(70)), v.description('Debtor account name')),
    post_code: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.description('Debtor account post code')),
    ),
    type: v.pipe(v.optional(TypeEnumSchema, 'IBAN'), v.description('Debtor account type')),
    type_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Debtor account type identifier'),
      ),
    ),
  }),
  v.description('Debtor account write serializer.'),
)

export type DebtorAccountWriteSchema = v.InferOutput<typeof DebtorAccountWriteSchema>

export const DebtorAccountWriteRequestSchema = v.pipe(
  v.object({
    account: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Debtor account type identifier'),
      ),
    ),
    address_country: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2)),
        v.description('Debtor account address country'),
      ),
    ),
    address_street: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(140)),
        v.description('Debtor account address street'),
      ),
    ),
    currency: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(3)), v.description('Debtor account currency')),
    ),
    name: v.pipe(v.pipe(v.string(), v.maxCodePoints(70)), v.description('Debtor account name')),
    post_code: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.description('Debtor account post code')),
    ),
    type: v.pipe(v.optional(TypeEnumSchema, 'IBAN'), v.description('Debtor account type')),
    type_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Debtor account type identifier'),
      ),
    ),
  }),
  v.description('Debtor account write serializer.'),
)

export type DebtorAccountWriteRequestSchema = v.InferOutput<typeof DebtorAccountWriteRequestSchema>

export const EndUserAgreementSchema = v.pipe(
  v.object({
    accepted: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date & time at which the end user accepted the agreement.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    access_scope: v.optional(
      v.pipe(
        v.array(v.array(v.optional(v.any(), ['balances', 'details', 'transactions']))),
        v.description(
          "Array containing one or several values of ['balances', 'details', 'transactions']",
        ),
      ),
    ),
    access_valid_for_days: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(90)), 90),
      v.description('Number of days from acceptance that the access can be used.'),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date & time at which the end user agreement was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ID of this End User Agreement, used to refer to this end user agreement in other API calls.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    institution_id: v.pipe(v.string(), v.description('an Institution ID for this EUA')),
    max_historical_days: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(730)), 90),
      v.description('Maximum number of days of transaction data to retrieve.'),
    ),
  }),
  v.description('EndUserAgreement.'),
)

export type EndUserAgreementSchema = v.InferOutput<typeof EndUserAgreementSchema>

export const EndUserAgreementRequestSchema = v.pipe(
  v.object({
    access_scope: v.optional(
      v.pipe(
        v.array(v.array(v.optional(v.any(), ['balances', 'details', 'transactions']))),
        v.description(
          "Array containing one or several values of ['balances', 'details', 'transactions']",
        ),
      ),
    ),
    access_valid_for_days: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(90)), 90),
      v.description('Number of days from acceptance that the access can be used.'),
    ),
    institution_id: v.pipe(v.string(), v.description('an Institution ID for this EUA')),
    max_historical_days: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(730)), 90),
      v.description('Maximum number of days of transaction data to retrieve.'),
    ),
  }),
  v.description('EndUserAgreement.'),
)

export type EndUserAgreementRequestSchema = v.InferOutput<typeof EndUserAgreementRequestSchema>

export const EnduserAcceptanceDetailsRequestSchema = v.pipe(
  v.object({ ip_address: v.string(), user_agent: v.string() }),
  v.description('Represents end-user details.'),
)

export type EnduserAcceptanceDetailsRequestSchema = v.InferOutput<
  typeof EnduserAcceptanceDetailsRequestSchema
>

export const ExecutionRuleEnumSchema = v.picklist(['following', 'preceding'])

export type ExecutionRuleEnumSchema = v.InferOutput<typeof ExecutionRuleEnumSchema>

export const FrequencyEnumSchema = v.picklist([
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

export type FrequencyEnumSchema = v.InferOutput<typeof FrequencyEnumSchema>

export const InstructedAmountSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{0,10}(\.\d{0,2})?$/)),
      v.description('Instructed amount'),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3)),
      v.description('Instructed amount currency'),
    ),
  }),
  v.description('InstructedAmountSerializer.'),
)

export type InstructedAmountSchema = v.InferOutput<typeof InstructedAmountSchema>

export const InstructedAmountRequestSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{0,10}(\.\d{0,2})?$/)),
      v.description('Instructed amount'),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3)),
      v.description('Instructed amount currency'),
    ),
  }),
  v.description('InstructedAmountSerializer.'),
)

export type InstructedAmountRequestSchema = v.InferOutput<typeof InstructedAmountRequestSchema>

export const IntegrationSchema = v.pipe(
  v.object({
    bic: v.optional(v.string()),
    countries: v.array(v.string()),
    id: v.string(),
    logo: v.string(),
    name: v.string(),
    transaction_total_days: v.optional(v.string(), '90'),
  }),
  v.description('Represents an Integration.'),
)

export type IntegrationSchema = v.InferOutput<typeof IntegrationSchema>

export const JWTObtainPairRequestSchema = v.pipe(
  v.object({
    secret_id: v.pipe(v.string(), v.description('Secret id from /user-secrets/')),
    secret_key: v.pipe(v.string(), v.description('Secret key from /user-secrets/')),
  }),
  v.description('Obtain JWT pair.'),
)

export type JWTObtainPairRequestSchema = v.InferOutput<typeof JWTObtainPairRequestSchema>

export const JWTRefreshRequestSchema = v.pipe(
  v.object({ refresh: v.string() }),
  v.description('Refresh access token.'),
)

export type JWTRefreshRequestSchema = v.InferOutput<typeof JWTRefreshRequestSchema>

export const PaginatedCreditorAccountListSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
    next: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?offset=400&limit=100'] }),
    ),
    previous: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?offset=200&limit=100'] }),
    ),
    results: v.array(CreditorAccountSchema),
  }),
)

export type PaginatedCreditorAccountListSchema = v.InferOutput<
  typeof PaginatedCreditorAccountListSchema
>

export const PaginatedEndUserAgreementListSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
    next: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({
        examples: ['https://ob.nordigen.com/api/v2/agreements/enduser/?limit=100&offset=0'],
      }),
    ),
    previous: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({
        examples: ['https://ob.nordigen.com/api/v2/agreements/enduser/?limit=100&offset=0'],
      }),
    ),
    results: v.array(EndUserAgreementSchema),
  }),
)

export type PaginatedEndUserAgreementListSchema = v.InferOutput<
  typeof PaginatedEndUserAgreementListSchema
>

export const PaymentProductEnumSchema = v.picklist(['T2P', 'SCT', 'ISCT', 'CBCT'])

export type PaymentProductEnumSchema = v.InferOutput<typeof PaymentProductEnumSchema>

export const PaymentStatusEnumSchema = v.picklist([
  'INIT',
  'ERRE',
  'ERRS',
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

export type PaymentStatusEnumSchema = v.InferOutput<typeof PaymentStatusEnumSchema>

export const PaymentTypeEnumSchema = v.picklist([
  'single-payment',
  'bulk-payment',
  'periodic-payment',
])

export type PaymentTypeEnumSchema = v.InferOutput<typeof PaymentTypeEnumSchema>

export const PaymentReadSchema = v.pipe(
  v.object({
    creditor_account: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Registered creditor account'),
    ),
    custom_payment_id: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(35)), v.description('Payment Custom Payment ID')),
    ),
    debtor_account: DebtorAccountWriteSchema,
    description: v.pipe(v.optional(v.string(), 'GOCARDLESS'), v.description('Payment description')),
    instructed_amount: v.pipe(InstructedAmountSchema, v.description('Instructed amount')),
    payment_id: v.optional(
      v.pipe(v.string(), v.description('Payment ID'), v.metadata({ readOnly: true })),
    ),
    payment_product: v.pipe(
      v.optional(PaymentProductEnumSchema, 'ISCT'),
      v.description('Payment product'),
    ),
    payment_status: v.optional(
      v.pipe(
        PaymentStatusEnumSchema,
        v.description('Payment end to end identification'),
        v.metadata({ readOnly: true }),
      ),
    ),
    payment_type: v.optional(
      v.pipe(PaymentTypeEnumSchema, v.description('Payment Type'), v.metadata({ readOnly: true })),
    ),
    redirect: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(1024))),
      v.description('Redirect URL to your application after payment is done'),
    ),
  }),
  v.description('PaymentReadSerializer.'),
)

export type PaymentReadSchema = v.InferOutput<typeof PaymentReadSchema>

export const PaginatedPaymentReadListSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
    next: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?offset=400&limit=100'] }),
    ),
    previous: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?offset=200&limit=100'] }),
    ),
    results: v.array(PaymentReadSchema),
  }),
)

export type PaginatedPaymentReadListSchema = v.InferOutput<typeof PaginatedPaymentReadListSchema>

export const Status1c5EnumSchema = v.picklist([
  'CR',
  'ID',
  'LN',
  'RJ',
  'ER',
  'SU',
  'EX',
  'GC',
  'UA',
  'GA',
  'SA',
])

export type Status1c5EnumSchema = v.InferOutput<typeof Status1c5EnumSchema>

export const RequisitionV2Schema = v.pipe(
  v.object({
    account_selection: v.pipe(
      v.optional(v.boolean(), false),
      v.description('option to enable account selection view for the end user'),
    ),
    accounts: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('array of account IDs retrieved within a scope of this requisition'),
        v.metadata({ readOnly: true }),
      ),
    ),
    agreement: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('EUA associated with this requisition'),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date & time at which the requisition was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    institution_id: v.pipe(v.string(), v.description('an Institution ID for this Requisition')),
    link: v.pipe(
      v.optional(
        v.pipe(v.string(), v.url()),
        'https://ob.nordigen.com/psd2/start/3fa85f64-5717-4562-b3fc-2c963f66afa6/{$INSTITUTION_ID}',
      ),
      v.description('link to initiate authorization with Institution'),
      v.metadata({ readOnly: true }),
    ),
    redirect: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(1024))),
      v.description('redirect URL to your application after end-user authorization with ASPSP'),
    ),
    redirect_immediate: v.pipe(
      v.optional(v.boolean(), false),
      v.description('enable redirect back to the client after account list received'),
    ),
    reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('additional ID to identify the end user'),
      ),
    ),
    ssn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('optional SSN field to verify ownership of the account'),
      ),
    ),
    status: v.optional(
      v.pipe(
        Status1c5EnumSchema,
        v.description('status of this requisition'),
        v.metadata({ readOnly: true }),
      ),
    ),
    user_language: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5)),
        v.description('A two-letter country code (ISO 639-1)'),
      ),
    ),
  }),
  v.description('RequisitionV2Serializer.'),
)

export type RequisitionV2Schema = v.InferOutput<typeof RequisitionV2Schema>

export const PaginatedRequisitionV2ListSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
    next: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['https://ob.nordigen.com/api/v2/requisitions/?limit=100&offset=0'] }),
    ),
    previous: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['https://ob.nordigen.com/api/v2/requisitions/?limit=100&offset=0'] }),
    ),
    results: v.array(RequisitionV2Schema),
  }),
)

export type PaginatedRequisitionV2ListSchema = v.InferOutput<
  typeof PaginatedRequisitionV2ListSchema
>

export const PeriodicPaymentSchema = v.pipe(
  v.object({
    day_of_execution: v.optional(v.string()),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    execution_rule: v.pipe(
      v.optional(ExecutionRuleEnumSchema, 'following'),
      v.description('Behavior when periodic payment dates fall on holiday.'),
    ),
    frequency: v.optional(FrequencyEnumSchema, 'Monthly'),
    start_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
  v.description('Periodic Payment Serializer.'),
)

export type PeriodicPaymentSchema = v.InferOutput<typeof PeriodicPaymentSchema>

export const PaymentWriteSchema = v.pipe(
  v.object({
    creditor_account: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Registered creditor account'),
    ),
    custom_payment_id: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(35)), v.description('Payment Custom Payment ID')),
    ),
    description: v.pipe(v.optional(v.string(), 'GOCARDLESS'), v.description('Payment description')),
    instructed_amount: v.pipe(InstructedAmountSchema, v.description('Instructed amount')),
    link: v.pipe(
      v.optional(
        v.pipe(v.string(), v.url()),
        'https://ob.nordigen.com/pis/start/83ca8de5-dbef-45fc-a137-f185d0e7a0d8/{$INSTITUTION_ID}',
      ),
      v.description('Link to initiate authorization with Institution'),
      v.metadata({ readOnly: true }),
    ),
    payment_id: v.optional(
      v.pipe(v.string(), v.description('Payment ID'), v.metadata({ readOnly: true })),
    ),
    payment_product: v.pipe(
      v.optional(PaymentProductEnumSchema, 'ISCT'),
      v.description('Payment product'),
    ),
    payment_status: v.optional(
      v.pipe(
        PaymentStatusEnumSchema,
        v.description('Payment end to end identification'),
        v.metadata({ readOnly: true }),
      ),
    ),
    payment_type: v.optional(
      v.pipe(PaymentTypeEnumSchema, v.description('Payment Type'), v.metadata({ readOnly: true })),
    ),
    periodic_payment: v.optional(PeriodicPaymentSchema),
    redirect: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(1024))),
      v.description('Redirect URL to your application after payment is done'),
    ),
    requested_execution_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Payment Execution date (for periodic payments)'),
      ),
    ),
  }),
  v.description('PaymentWriteSerializer.'),
)

export type PaymentWriteSchema = v.InferOutput<typeof PaymentWriteSchema>

export const PeriodicPaymentRequestSchema = v.pipe(
  v.object({
    day_of_execution: v.optional(v.string()),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    execution_rule: v.pipe(
      v.optional(ExecutionRuleEnumSchema, 'following'),
      v.description('Behavior when periodic payment dates fall on holiday.'),
    ),
    frequency: v.optional(FrequencyEnumSchema, 'Monthly'),
    start_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
  v.description('Periodic Payment Serializer.'),
)

export type PeriodicPaymentRequestSchema = v.InferOutput<typeof PeriodicPaymentRequestSchema>

export const PaymentWriteRequestSchema = v.pipe(
  v.object({
    creditor_account: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Registered creditor account'),
    ),
    custom_payment_id: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(35)), v.description('Payment Custom Payment ID')),
    ),
    debtor_account: v.optional(
      v.pipe(
        DebtorAccountWriteRequestSchema,
        v.description('Debtor account'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    description: v.pipe(v.optional(v.string(), 'GOCARDLESS'), v.description('Payment description')),
    institution_id: v.pipe(
      v.optional(v.string(), 'SWEDBANK_SANDBOX_SANDLV22'),
      v.description('Institution ID for Payment'),
      v.metadata({ writeOnly: true }),
    ),
    instructed_amount: v.pipe(InstructedAmountRequestSchema, v.description('Instructed amount')),
    payment_product: v.pipe(
      v.optional(PaymentProductEnumSchema, 'ISCT'),
      v.description('Payment product'),
    ),
    periodic_payment: v.optional(PeriodicPaymentRequestSchema),
    redirect: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(1024))),
      v.description('Redirect URL to your application after payment is done'),
    ),
    requested_execution_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Payment Execution date (for periodic payments)'),
      ),
    ),
  }),
  v.description('PaymentWriteSerializer.'),
)

export type PaymentWriteRequestSchema = v.InferOutput<typeof PaymentWriteRequestSchema>

export const PremiumAccountQuerySchema = v.pipe(
  v.partial(
    v.object({
      country: CountryEnumSchema,
      date_from: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      date_to: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  v.description('Filter country.'),
)

export type PremiumAccountQuerySchema = v.InferOutput<typeof PremiumAccountQuerySchema>

export const RequisitionLinkParamsRequestSchema = v.pipe(
  v.object({
    aspsp_id: v.pipe(
      v.string(),
      v.description(
        "ASPSP ID. Should match one used while creating EUA, if it's linked to this requisition",
      ),
    ),
  }),
  v.description('RequisitionLinkParamsSerializer.'),
)

export type RequisitionLinkParamsRequestSchema = v.InferOutput<
  typeof RequisitionLinkParamsRequestSchema
>

export const RequisitionLinksSchema = v.pipe(
  v.partial(
    v.object({ initiate: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })) }),
  ),
  v.description('RequisitionLinksSerializer.'),
)

export type RequisitionLinksSchema = v.InferOutput<typeof RequisitionLinksSchema>

export const RequisitionV2RequestSchema = v.pipe(
  v.object({
    account_selection: v.pipe(
      v.optional(v.boolean(), false),
      v.description('option to enable account selection view for the end user'),
    ),
    agreement: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('EUA associated with this requisition'),
      ),
    ),
    institution_id: v.pipe(v.string(), v.description('an Institution ID for this Requisition')),
    redirect: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(1024))),
      v.description('redirect URL to your application after end-user authorization with ASPSP'),
    ),
    redirect_immediate: v.pipe(
      v.optional(v.boolean(), false),
      v.description('enable redirect back to the client after account list received'),
    ),
    reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('additional ID to identify the end user'),
      ),
    ),
    ssn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('optional SSN field to verify ownership of the account'),
      ),
    ),
    user_language: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5)),
        v.description('A two-letter country code (ISO 639-1)'),
      ),
    ),
  }),
  v.description('RequisitionV2Serializer.'),
)

export type RequisitionV2RequestSchema = v.InferOutput<typeof RequisitionV2RequestSchema>

export const SpectacularJWTObtainSchema = v.pipe(
  v.object({
    access: v.optional(
      v.pipe(v.string(), v.description('Your access token'), v.metadata({ readOnly: true })),
    ),
    access_expires: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 86400),
      v.description('Access token expires in seconds'),
      v.metadata({ readOnly: true }),
    ),
    refresh: v.optional(
      v.pipe(v.string(), v.description('Your refresh token'), v.metadata({ readOnly: true })),
    ),
    refresh_expires: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 2592000),
      v.description('Refresh token expires in seconds'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Obtain new JWT pair.'),
)

export type SpectacularJWTObtainSchema = v.InferOutput<typeof SpectacularJWTObtainSchema>

export const SpectacularJWTRefreshSchema = v.pipe(
  v.object({
    access: v.optional(
      v.pipe(v.string(), v.description('Your access token'), v.metadata({ readOnly: true })),
    ),
    access_expires: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 86400),
      v.description('Access token expires in seconds'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Refresh Access token.'),
)

export type SpectacularJWTRefreshSchema = v.InferOutput<typeof SpectacularJWTRefreshSchema>

export const SpectacularRequisitionV2Schema = v.pipe(
  v.object({
    account_selection: v.pipe(
      v.optional(v.boolean(), false),
      v.description('option to enable account selection view for the end user'),
    ),
    accounts: v.pipe(
      v.optional(v.array(v.any()), []),
      v.description('array of account IDs retrieved within a scope of this requisition'),
      v.metadata({ readOnly: true }),
    ),
    agreement: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('EUA associated with this requisition'),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date & time at which the requisition was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    institution_id: v.pipe(v.string(), v.description('an Institution ID for this Requisition')),
    link: v.pipe(
      v.optional(
        v.pipe(v.string(), v.url()),
        'https://ob.nordigen.com/psd2/start/3fa85f64-5717-4562-b3fc-2c963f66afa6/{$INSTITUTION_ID}',
      ),
      v.description('link to initiate authorization with Institution'),
      v.metadata({ readOnly: true }),
    ),
    redirect: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(1024))),
      v.description('redirect URL to your application after end-user authorization with ASPSP'),
    ),
    redirect_immediate: v.pipe(
      v.optional(v.boolean(), false),
      v.description('enable redirect back to the client after account list received'),
    ),
    reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('additional ID to identify the end user'),
      ),
    ),
    ssn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('optional SSN field to verify ownership of the account'),
      ),
    ),
    status: v.optional(
      v.pipe(
        Status1c5EnumSchema,
        v.description('status of this requisition'),
        v.metadata({ readOnly: true }),
      ),
    ),
    user_language: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5)),
        v.description('A two-letter country code (ISO 639-1)'),
      ),
    ),
  }),
  v.description('Create requisition.'),
)

export type SpectacularRequisitionV2Schema = v.InferOutput<typeof SpectacularRequisitionV2Schema>

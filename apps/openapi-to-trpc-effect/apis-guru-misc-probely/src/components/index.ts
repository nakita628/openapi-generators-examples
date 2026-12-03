import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const IdSchema = Schema.String.annotate({
  description: 'Object id.',
  jsonSchemaExamples: ['jMXUw-BE_2vd'],
  readOnly: true,
})

export type IdSchema = Schema.Schema.Type<typeof IdSchema>

export const TokenSchema = Schema.String.annotate({
  description: 'Authentication token',
  jsonSchemaExamples: [
    'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
  ],
  readOnly: true,
})

export type TokenSchema = Schema.Schema.Type<typeof TokenSchema>

export const NameSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({ description: 'Custom name for the resource', jsonSchemaExamples: ['Object name'] })

export type NameSchema = Schema.Schema.Type<typeof NameSchema>

export const APIKeySchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  key: Schema.optionalKey(TokenSchema),
  name: Schema.optionalKey(NameSchema),
}).annotate({ description: 'API Key object' })

export type APIKeySchema = Schema.Schema.Type<typeof APIKeySchema>

export const AccountAutoCollectionSchema = Schema.Literals(['on', 'off']).annotate({
  description: 'Collection for the next billing period is autommatic/manual',
  jsonSchemaExamples: ['on'],
  readOnly: true,
})

export type AccountAutoCollectionSchema = Schema.Schema.Type<typeof AccountAutoCollectionSchema>

export const AccountBalanceSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Account balance in cents',
  jsonSchemaExamples: [0],
})

export type AccountBalanceSchema = Schema.Schema.Type<typeof AccountBalanceSchema>

export const CurrencyCodeSchema = Schema.String.annotate({
  description: '3 letter currency code',
  jsonSchemaExamples: ['EUR'],
})

export type CurrencyCodeSchema = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const FreeTargetQuantitySchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of free targets',
  jsonSchemaExamples: [3],
})

export type FreeTargetQuantitySchema = Schema.Schema.Type<typeof FreeTargetQuantitySchema>

export const HasUsedTrialSchema = Schema.Boolean.annotate({
  description: "Has account used up it's trial",
  jsonSchemaExamples: [true],
})

export type HasUsedTrialSchema = Schema.Schema.Type<typeof HasUsedTrialSchema>

export const AccountNextBillingAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Date of next billing',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type AccountNextBillingAtSchema = Schema.Schema.Type<typeof AccountNextBillingAtSchema>

export const PlanAllowedScanProfilesSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['normal'] }),
).annotate({ description: 'List of scan profiles allowed by the plan' })

export type PlanAllowedScanProfilesSchema = Schema.Schema.Type<typeof PlanAllowedScanProfilesSchema>

export const PlanChargeModelSchema = Schema.Literals(['per_unit', 'flat_fee']).annotate({
  description:
    '* per_unit - each target is paid independently\n* flat_fee - targets are paid as a pool\n',
  jsonSchemaExamples: ['per_unit'],
  readOnly: true,
})

export type PlanChargeModelSchema = Schema.Schema.Type<typeof PlanChargeModelSchema>

export const DescSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({
  description: 'Custom description for the resource',
  jsonSchemaExamples: ['Object description'],
})

export type DescSchema = Schema.Schema.Type<typeof DescSchema>

export const PlanIsTrialSchema = Schema.Boolean.annotate({
  description: 'Is this a trial plan',
  jsonSchemaExamples: [false],
})

export type PlanIsTrialSchema = Schema.Schema.Type<typeof PlanIsTrialSchema>

export const BillingPeriodSchema = Schema.String.annotate({
  description: 'Number of of period unit between charges',
  jsonSchemaExamples: [1],
})

export type BillingPeriodSchema = Schema.Schema.Type<typeof BillingPeriodSchema>

export const BillingPeriodUnitSchema = Schema.Literals(['month', 'year']).annotate({
  description: 'Unit of billing period',
})

export type BillingPeriodUnitSchema = Schema.Schema.Type<typeof BillingPeriodUnitSchema>

export const PriceSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Price in cents',
  jsonSchemaExamples: [5000],
})

export type PriceSchema = Schema.Schema.Type<typeof PriceSchema>

export const PlanSchema = Schema.Struct({
  allowed_scan_profiles: Schema.optionalKey(PlanAllowedScanProfilesSchema),
  charge_model: Schema.optionalKey(PlanChargeModelSchema),
  currency_code: Schema.optionalKey(CurrencyCodeSchema),
  description: Schema.optionalKey(DescSchema),
  id: Schema.optionalKey(IdSchema),
  is_trial: Schema.optionalKey(PlanIsTrialSchema),
  name: Schema.optionalKey(NameSchema),
  period: Schema.optionalKey(BillingPeriodSchema),
  period_unit: Schema.optionalKey(BillingPeriodUnitSchema),
  price: Schema.optionalKey(PriceSchema),
})

export type PlanSchema = Schema.Schema.Type<typeof PlanSchema>

export const PlanTargetQuantitySchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of subscribed targets',
  jsonSchemaExamples: [3],
})

export type PlanTargetQuantitySchema = Schema.Schema.Type<typeof PlanTargetQuantitySchema>

export const PoolSizeSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Maximum number of subscribed target for pool plans',
  jsonSchemaExamples: [5],
})

export type PoolSizeSchema = Schema.Schema.Type<typeof PoolSizeSchema>

export const AccountStatusSchema = Schema.Literals(['active', 'trial_ended', 'canceled']).annotate({
  description:
    '* active - active subscription, either trial or paying\n* trial_ended - trial ended and subscription was discontinued\n* canceled - subscription canceled\n',
  jsonSchemaExamples: ['active'],
  readOnly: true,
})

export type AccountStatusSchema = Schema.Schema.Type<typeof AccountStatusSchema>

export const TrialEndSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Trial termination date',
  jsonSchemaExamples: ['2018-01-31T16:32:52.226652Z'],
})

export type TrialEndSchema = Schema.Schema.Type<typeof TrialEndSchema>

export const AccountSchema = Schema.Struct({
  auto_collection: Schema.optionalKey(AccountAutoCollectionSchema),
  balance: Schema.optionalKey(AccountBalanceSchema),
  balance_currency_code: Schema.optionalKey(CurrencyCodeSchema),
  free_target_quantity: Schema.optionalKey(FreeTargetQuantitySchema),
  has_used_trial: Schema.optionalKey(HasUsedTrialSchema),
  heroku: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Heroku accounts (for future use)' }),
  ),
  next_billing_at: Schema.optionalKey(AccountNextBillingAtSchema),
  plan: Schema.optionalKey(PlanSchema),
  plan_target_quantity: Schema.optionalKey(PlanTargetQuantitySchema),
  pool_size: Schema.optionalKey(PoolSizeSchema),
  status: Schema.optionalKey(AccountStatusSchema),
  trialEnd: Schema.optionalKey(TrialEndSchema),
})

export type AccountSchema = Schema.Schema.Type<typeof AccountSchema>

export const ActionSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['trial', 'plan', 'subscribe'])).annotate({
      description:
        'Action to enable targets:\n* null - no action required\n* trial - start a trial\n* plan - select a plan to subscribe\n* subscribe - add target to subscribed plan\n',
    }),
  ),
})

export type ActionSchema = Schema.Schema.Type<typeof ActionSchema>

export const ActionsSchema = Schema.Array(
  Schema.Struct({
    action: Schema.optionalKey(
      Schema.Literals([
        'edit',
        'delete',
        'trial',
        'plan',
        'subscribe',
        'unsubscribe',
        'archive',
        'activate',
      ]).annotate({
        description:
          'Actions are:\n* edit - edit target\n* delete - delete target\n* trial - start a trial with this target\n* plan - select a subscipition plan with this target\n* subscribe - add target to subscribed plan\n* unsubscribe - remove target from subscription\n* archive - archive target\n* activate - unarchive target\n',
      }),
    ),
    label: Schema.optionalKey(Schema.String.annotate({ description: 'Label or the action' })),
  }),
)

export type ActionsSchema = Schema.Schema.Type<typeof ActionsSchema>

export const ChangedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Date time of the last change',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type ChangedSchema = Schema.Schema.Type<typeof ChangedSchema>

export const UserEmailSchema = Schema.String.annotate({
  description:
    "User's email (changing this resets the user's password and revokes existing tokens)",
  jsonSchemaExamples: ['example@probely.com'],
})

export type UserEmailSchema = Schema.Schema.Type<typeof UserEmailSchema>

export const UserIdSchema = Schema.String.annotate({
  description: "User's id",
  jsonSchemaExamples: ['jMXUw-BE_2vd'],
})

export type UserIdSchema = Schema.Schema.Type<typeof UserIdSchema>

export const UserNameSchema = Schema.String.annotate({
  description: "User's name",
  jsonSchemaExamples: ['Henrique Cimento'],
})

export type UserNameSchema = Schema.Schema.Type<typeof UserNameSchema>

export const ChangedBySchema = Schema.Struct({
  email: Schema.optionalKey(UserEmailSchema),
  id: Schema.optionalKey(UserIdSchema),
  name: Schema.optionalKey(UserNameSchema),
}).annotate({ description: 'User that last modified the object', readOnly: true })

export type ChangedBySchema = Schema.Schema.Type<typeof ChangedBySchema>

export const ActivitySchema = Schema.Struct({
  change: Schema.optionalKey(
    Schema.Literals(['created', 'comment', 'found', 'changed']).annotate({
      description:
        'Type of change:\n  * created - First time the issue is found\n  * comment - User left a comment in the timeline\n  * found - Found again in a later scan\n  * changed - One of the parameters of the finding was changed\n   (e.g. severity)\n',
    }),
  ),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  field: Schema.optionalKey(Schema.String.annotate({ description: 'Field that was changed' })),
  old_value: Schema.optionalKey(Schema.String.annotate({ description: 'Previous value' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'New value' })),
})

export type ActivitySchema = Schema.Schema.Type<typeof ActivitySchema>

export const CookiesSchema = Schema.Array(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Cookie name.', jsonSchemaExamples: ['cookie_1'] }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Cookie value.',
        jsonSchemaExamples: ['cookie_value'],
      }),
    ),
  }),
).annotate({ description: 'Custom cookies name/value pairs' })

export type CookiesSchema = Schema.Schema.Type<typeof CookiesSchema>

export const HeadersSchema = Schema.Array(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Header name.',
        jsonSchemaExamples: ['X-Custom-Header'],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'Header value.', jsonSchemaExamples: ['XXXXX'] }),
    ),
  }),
).annotate({ description: 'Custom headers name value pairs' })

export type HeadersSchema = Schema.Schema.Type<typeof HeadersSchema>

export const HostSchema = Schema.String.annotate({ description: 'Fully qualified hostname' })

export type HostSchema = Schema.Schema.Type<typeof HostSchema>

export const IncludeSchema = Schema.Boolean.annotate({ description: 'Use this asset in scans.' })

export type IncludeSchema = Schema.Schema.Type<typeof IncludeSchema>

export const FrameworkNamesSchema = Schema.String.annotate({
  description: 'Framework/Software name.',
  jsonSchemaExamples: ['nginx'],
})

export type FrameworkNamesSchema = Schema.Schema.Type<typeof FrameworkNamesSchema>

export const StackSchema = Schema.Array(FrameworkNamesSchema).annotate({
  description: 'List of frameworks detected on this resource',
  readOnly: true,
})

export type StackSchema = Schema.Schema.Type<typeof StackSchema>

export const VerificationDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Verification date time',
  jsonSchemaExamples: ['2018-01-31T16:32:52.226652Z'],
  readOnly: true,
})

export type VerificationDateSchema = Schema.Schema.Type<typeof VerificationDateSchema>

export const VerificationLastErrorSchema = Schema.String.annotate({
  description: 'Reason for last verification failure.',
  readOnly: true,
})

export type VerificationLastErrorSchema = Schema.Schema.Type<typeof VerificationLastErrorSchema>

export const VerificationMethodSchema = Schema.Literals(['dns', 'file']).annotate({
  description:
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  readOnly: true,
})

export type VerificationMethodSchema = Schema.Schema.Type<typeof VerificationMethodSchema>

export const VerificationTokenSchema = Schema.String.annotate({
  description: 'Token used to verify',
  jsonSchemaExamples: ['a38351cb-ede8-4dc8-9366-80d3a7042d9a'],
  readOnly: true,
})

export type VerificationTokenSchema = Schema.Schema.Type<typeof VerificationTokenSchema>

export const VerifiedSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Has resource ownership been verified', readOnly: true })

export type VerifiedSchema = Schema.Schema.Type<typeof VerifiedSchema>

export const AssetSchema = Schema.Struct({
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  cookies: Schema.optionalKey(CookiesSchema),
  desc: Schema.optionalKey(DescSchema),
  headers: Schema.optionalKey(HeadersSchema),
  host: Schema.optionalKey(HostSchema),
  id: Schema.optionalKey(IdSchema),
  include: Schema.optionalKey(IncludeSchema),
  name: Schema.optionalKey(NameSchema),
  stack: Schema.optionalKey(StackSchema),
  verification_date: Schema.optionalKey(VerificationDateSchema),
  verification_last_error: Schema.optionalKey(VerificationLastErrorSchema),
  verification_method: Schema.optionalKey(VerificationMethodSchema),
  verification_token: Schema.optionalKey(VerificationTokenSchema),
  verified: Schema.optionalKey(VerifiedSchema),
}).annotate({ description: 'Secondary domain of a target' })

export type AssetSchema = Schema.Schema.Type<typeof AssetSchema>

export const AssigneeSchema = Schema.Struct({
  email: Schema.optionalKey(UserEmailSchema),
  id: Schema.optionalKey(UserIdSchema),
  name: Schema.optionalKey(UserNameSchema),
}).annotate({ description: 'Assigned user' })

export type AssigneeSchema = Schema.Schema.Type<typeof AssigneeSchema>

export const PasswordSchema = Schema.String.annotate({ jsonSchemaExamples: ['dolphins'] })

export type PasswordSchema = Schema.Schema.Type<typeof PasswordSchema>

export const BasicAuthUsernameSchema = Schema.String.annotate({
  description: 'Username',
  jsonSchemaExamples: ['probely'],
})

export type BasicAuthUsernameSchema = Schema.Schema.Type<typeof BasicAuthUsernameSchema>

export const BasicAuthSchema = Schema.Struct({
  password: Schema.optionalKey(PasswordSchema),
  username: Schema.optionalKey(BasicAuthUsernameSchema),
}).annotate({ description: 'Basic authentication credentials' })

export type BasicAuthSchema = Schema.Schema.Type<typeof BasicAuthSchema>

export const AddressSchema = Schema.String.annotate({ description: 'Address' })

export type AddressSchema = Schema.Schema.Type<typeof AddressSchema>

export const CitySchema = Schema.String.annotate({
  description: 'City',
  jsonSchemaExamples: ['Munich'],
})

export type CitySchema = Schema.Schema.Type<typeof CitySchema>

export const CountrySchema = Schema.String.annotate({
  description: 'ISO 3166 alpha-2 country code',
  jsonSchemaExamples: ['DE'],
})

export type CountrySchema = Schema.Schema.Type<typeof CountrySchema>

export const EmailSchema = Schema.String.annotate({ description: 'Contact email' })

export type EmailSchema = Schema.Schema.Type<typeof EmailSchema>

export const FirstNameSchema = Schema.String.annotate({ description: 'First name' })

export type FirstNameSchema = Schema.Schema.Type<typeof FirstNameSchema>

export const LastNameSchema = Schema.String.annotate({ description: 'Last name' })

export type LastNameSchema = Schema.Schema.Type<typeof LastNameSchema>

export const RegistrationNumberSchema = Schema.String.annotate({
  description: 'Company registration number',
})

export type RegistrationNumberSchema = Schema.Schema.Type<typeof RegistrationNumberSchema>

export const VatSchema = Schema.String.annotate({ description: 'Company VAT registration number' })

export type VatSchema = Schema.Schema.Type<typeof VatSchema>

export const ZipCodeSchema = Schema.String.annotate({ description: 'Address ZIP code' })

export type ZipCodeSchema = Schema.Schema.Type<typeof ZipCodeSchema>

export const BillingSchema = Schema.Struct({
  address: AddressSchema,
  city: CitySchema,
  country: CountrySchema,
  email: EmailSchema,
  first_name: FirstNameSchema,
  last_name: LastNameSchema,
  other: Schema.optionalKey(Schema.String.annotate({ description: 'Extra data' })),
  reg_number: Schema.optionalKey(RegistrationNumberSchema),
  vat_number: VatSchema,
  zip: ZipCodeSchema,
})

export type BillingSchema = Schema.Schema.Type<typeof BillingSchema>

export const CreatedBySchema = Schema.Struct({
  email: Schema.optionalKey(UserEmailSchema),
  id: Schema.optionalKey(UserIdSchema),
  name: Schema.optionalKey(UserNameSchema),
}).annotate({ description: 'User that created the object', readOnly: true })

export type CreatedBySchema = Schema.Schema.Type<typeof CreatedBySchema>

export const DefinitionSchema = Schema.Struct({
  desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vulnerability definition description.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability definition id.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vulnerability definition name.' }),
  ),
}).annotate({ readOnly: true })

export type DefinitionSchema = Schema.Schema.Type<typeof DefinitionSchema>

export const UserIsActiveSchema = Schema.Boolean.annotate({
  description: 'Deleted users are marked as not active',
})

export type UserIsActiveSchema = Schema.Schema.Type<typeof UserIsActiveSchema>

export const UserIsAdminSchema = Schema.Boolean.annotate({
  description: 'Account admin',
  readOnly: true,
})

export type UserIsAdminSchema = Schema.Schema.Type<typeof UserIsAdminSchema>

export const UserIsBillingAdminSchema = Schema.Boolean.annotate({
  description: 'Billing contact for the account',
})

export type UserIsBillingAdminSchema = Schema.Schema.Type<typeof UserIsBillingAdminSchema>

export const UserTitleSchema = Schema.Literals([
  'ceo',
  'cto',
  'cso',
  'seceng',
  'dev',
  'devop',
  'manager',
  'other',
])

export type UserTitleSchema = Schema.Schema.Type<typeof UserTitleSchema>

export const UserSchema = Schema.Struct({
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  email: Schema.optionalKey(UserEmailSchema),
  id: Schema.optionalKey(IdSchema),
  is_active: Schema.optionalKey(UserIsActiveSchema),
  is_admin: Schema.optionalKey(UserIsAdminSchema),
  is_billing_admin: Schema.optionalKey(UserIsBillingAdminSchema),
  name: Schema.optionalKey(UserNameSchema),
  title: Schema.optionalKey(UserTitleSchema),
})

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const ScanProfileSchema = Schema.Literals(['safe', 'normal', 'full', 'lightning'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('normal')))
  .annotate({
    description:
      "* lightning - fast simple scan\n* normal - default profile\n* full - does everything the default profile does and adds boolean based\nSQL injection tests\n* safe - doesn't use any content changing methods (no POST, DELETE, etc)\nand tries fewer payloads for SQL injection tests\n",
    jsonSchemaExamples: ['normal'],
  })

export type ScanProfileSchema = Schema.Schema.Type<typeof ScanProfileSchema>

export const ConnectedTargetSchema = Schema.String.annotate({
  description: 'Id of the connected target in a multi-environment targets.\n',
})

export type ConnectedTargetSchema = Schema.Schema.Type<typeof ConnectedTargetSchema>

export const EnabledSchema = Schema.Boolean.annotate({
  description:
    "Certain operations (e.g. changing a target's `type`) may require going through billing. Until the change is reverted or the billing is settled.\n",
  readOnly: true,
})

export type EnabledSchema = Schema.Schema.Type<typeof EnabledSchema>

export const EnvironmentSchema = Schema.Literals(['testing', 'production'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('testing')))
  .annotate({
    description: 'Multi-environment targets can identify environments using this property.\n',
  })

export type EnvironmentSchema = Schema.Schema.Type<typeof EnvironmentSchema>

export const ReportTypeSchema = Schema.Literals(['default', 'owasp', 'pci']).annotate({
  description:
    '* default - default report, no extra information added\n* owasp - adds table on OWASP Top 10 most critical web application risks\n* pci - adds table on PCI requirements\n',
})

export type ReportTypeSchema = Schema.Schema.Type<typeof ReportTypeSchema>

export const FormLoginSchema = Schema.Array(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Field name/id', jsonSchemaExamples: ['username'] }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'Field input', jsonSchemaExamples: ['probely'] }),
    ),
  }),
).annotate({ description: 'Form login field name, field input pairs' })

export type FormLoginSchema = Schema.Schema.Type<typeof FormLoginSchema>

export const FormLoginCheckPatternSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({ description: 'Pattern to check successful authentication (not used)' })

export type FormLoginCheckPatternSchema = Schema.Schema.Type<typeof FormLoginCheckPatternSchema>

export const FormLoginUrlSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({
  description: 'URL for the form login',
  jsonSchemaExamples: ['https://app.probely.com/'],
})

export type FormLoginUrlSchema = Schema.Schema.Type<typeof FormLoginUrlSchema>

export const HasBasicAuthSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Use basic authentication in scan', jsonSchemaExamples: [true] })

export type HasBasicAuthSchema = Schema.Schema.Type<typeof HasBasicAuthSchema>

export const HasFormLoginSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Does the resource use form login', jsonSchemaExamples: [true] })

export type HasFormLoginSchema = Schema.Schema.Type<typeof HasFormLoginSchema>

export const SiteHostSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({ description: 'Site host', jsonSchemaExamples: ['app.probely.com'], readOnly: true })

export type SiteHostSchema = Schema.Schema.Type<typeof SiteHostSchema>

export const SiteUrlSchema = Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
  .pipe(Schema.withDecodingDefault(Effect.succeed('')))
  .annotate({
    description:
      'Site URL, it should include the path if the site is not located at the root. This URL can only be set once.\n',
    jsonSchemaExamples: ['https://app.probely.com'],
  })

export type SiteUrlSchema = Schema.Schema.Type<typeof SiteUrlSchema>

export const WhitelistSchema = Schema.Array(
  Schema.String.annotate({
    description: 'Paths that the spider should visit that are not directly accessible\n',
    jsonSchemaExamples: ['/private/path/'],
  }),
)

export type WhitelistSchema = Schema.Schema.Type<typeof WhitelistSchema>

export const SiteSchema = Schema.Struct({
  basic_auth: Schema.optionalKey(BasicAuthSchema),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  cookies: Schema.optionalKey(CookiesSchema),
  desc: Schema.optionalKey(DescSchema),
  form_login: Schema.optionalKey(FormLoginSchema),
  form_login_check_pattern: Schema.optionalKey(FormLoginCheckPatternSchema),
  form_login_url: Schema.optionalKey(FormLoginUrlSchema),
  has_basic_auth: Schema.optionalKey(HasBasicAuthSchema),
  has_form_login: Schema.optionalKey(HasFormLoginSchema),
  headers: Schema.optionalKey(HeadersSchema),
  host: Schema.optionalKey(SiteHostSchema),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(NameSchema),
  stack: Schema.optionalKey(StackSchema),
  url: Schema.optionalKey(SiteUrlSchema),
  verification_date: Schema.optionalKey(VerificationDateSchema),
  verification_last_error: Schema.optionalKey(VerificationLastErrorSchema),
  verification_method: Schema.optionalKey(VerificationMethodSchema),
  verification_token: Schema.optionalKey(VerificationTokenSchema),
  verified: Schema.optionalKey(VerifiedSchema),
  whitelist: Schema.optionalKey(WhitelistSchema),
}).annotate({ description: 'Main resource associated with a target' })

export type SiteSchema = Schema.Schema.Type<typeof SiteSchema>

export const TargetTypeSchema = Schema.Literals(['free', 'single', 'multi'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('single')))
  .annotate({
    description:
      'The type of a target determines what the limitations imposed on a\ntarget.\n* free - Every account is allowed to have 5 free targets, these targets\ndo not need to be verified but can only perform lightning\nscans.\n* single - Single environment targets need to be verified but are\nallowed to run any type of scan allowed by the plan.\n* multi - Multi environment targets are used when you want\nto scan the same application in different environments.\n',
  })

export type TargetTypeSchema = Schema.Schema.Type<typeof TargetTypeSchema>

export const TargetSchema = Schema.Struct({
  allowed_scan_profiles: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(ScanProfileSchema),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of the scan profile.' }),
        ),
      }),
    ).annotate({ description: 'Valid scan profiles for the target.', readOnly: true }),
  ),
  assets: Schema.optionalKey(
    Schema.Array(AssetSchema).annotate({
      description: 'Secondary domains that should be scanned',
      readOnly: true,
    }),
  ),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  connected_target: Schema.optionalKey(ConnectedTargetSchema),
  enabled: Schema.optionalKey(EnabledSchema),
  environment: Schema.optionalKey(EnvironmentSchema),
  id: Schema.optionalKey(IdSchema),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
    }),
  ),
  name: Schema.optionalKey(NameSchema),
  report_type: Schema.optionalKey(ReportTypeSchema),
  scan_profile: Schema.optionalKey(ScanProfileSchema),
  site: Schema.optionalKey(SiteSchema),
  type: Schema.optionalKey(TargetTypeSchema),
})

export type TargetSchema = Schema.Schema.Type<typeof TargetSchema>

export const ScanCompletedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Date time of scan completion',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type ScanCompletedSchema = Schema.Schema.Type<typeof ScanCompletedSchema>

export const CreatedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Date time of creation',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type CreatedSchema = Schema.Schema.Type<typeof CreatedSchema>

export const ScanStartedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Date time of scan start',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type ScanStartedSchema = Schema.Schema.Type<typeof ScanStartedSchema>

export const ScanStatusSchema = Schema.Literals([
  'queued',
  'started',
  'under_review',
  'completed',
  'completed_with_errors',
  'failed',
  'canceled',
  'canceling',
]).annotate({
  description:
    'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
})

export type ScanStatusSchema = Schema.Schema.Type<typeof ScanStatusSchema>

export const TargetSimpleSchema = Schema.Struct({
  desc: Schema.optionalKey(DescSchema),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(NameSchema),
  stack: Schema.optionalKey(StackSchema),
  url: Schema.optionalKey(Schema.String.annotate({ description: "Target's site URL" })),
}).annotate({ readOnly: true })

export type TargetSimpleSchema = Schema.Schema.Type<typeof TargetSimpleSchema>

export const ScanSchema = Schema.Struct({
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  completed: Schema.optionalKey(ScanCompletedSchema),
  crawler: Schema.optionalKey(
    Schema.Struct({
      error: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible errors from the crawler',
        }),
      ),
      state: Schema.optionalKey(
        Schema.Literals(['started', 'ended']).annotate({
          description: 'The current state of the crawler',
        }),
      ),
      status: Schema.optionalKey(
        Schema.Struct({
          '0': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of crawled URLs' }),
          ),
          '1': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of URLs in the queue',
            }),
          ),
        }).annotate({
          description: 'The number of crawled URLs and total number of URLs in the queue',
        }),
      ),
      warning: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible warnings from the crawler',
        }),
      ),
    }).annotate({
      description: 'Information on the status of the crawling step of the scanning process',
    }),
  ),
  created: Schema.optionalKey(CreatedSchema),
  created_by: Schema.optionalKey(CreatedBySchema),
  fingerprinter: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of detected frameworks/software on the target',
        }),
      ),
      error: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible errors from the fingerprinter',
        }),
      ),
      state: Schema.optionalKey(
        Schema.Literals(['started', 'ended']).annotate({
          description: 'The current state of the fingerprinter',
        }),
      ),
      warning: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible warnings from the fingerprinter',
        }),
      ),
    }).annotate({
      description: 'Information on the status of the crawling step of the scanning process',
    }),
  ),
  highs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of high severity findings in this scan',
    }),
  ),
  id: Schema.optionalKey(IdSchema),
  lows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of low severity findings in this scan',
    }),
  ),
  mediums: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of medium severity findings in this scan',
    }),
  ),
  scan_profile: Schema.optionalKey(ScanProfileSchema),
  scanner: Schema.optionalKey(
    Schema.Struct({
      error: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible errors from the scanner',
        }),
      ),
      state: Schema.optionalKey(
        Schema.Literals(['started', 'ended']).annotate({
          description: 'The current state of the scanner',
        }),
      ),
      status: Schema.optionalKey(
        Schema.Struct({
          '0': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of completed tasks',
            }),
          ),
          '1': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of tasks in the queue',
            }),
          ),
        }).annotate({
          description:
            'The number of scanner tasks completed and total number of tasks in the queue',
        }),
      ),
      warning: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible warnings from the scanner',
        }),
      ),
    }).annotate({
      description:
        'Information on the status of the search for vulnerabilities of the scanning process',
    }),
  ),
  started: Schema.optionalKey(ScanStartedSchema),
  status: Schema.optionalKey(ScanStatusSchema),
  target: Schema.optionalKey(TargetSimpleSchema),
})

export type ScanSchema = Schema.Schema.Type<typeof ScanSchema>

export const FindingCVSSScoreSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
).annotate({ description: 'CVSS score', jsonSchemaExamples: [6.5], readOnly: true })

export type FindingCVSSScoreSchema = Schema.Schema.Type<typeof FindingCVSSScoreSchema>

export const FindingCVSSVectorSchema = Schema.String.annotate({
  description: 'CVSS vector',
  jsonSchemaExamples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N'],
  readOnly: true,
})

export type FindingCVSSVectorSchema = Schema.Schema.Type<typeof FindingCVSSVectorSchema>

export const FindingInsertionPointSchema = Schema.Literals([
  'cookie',
  'header',
  'parameter',
  'arbitrary_url_param_name',
  'url_path_folder',
  '',
]).annotate({
  description:
    'An insertion point is the place in the HTTP request where the\nmalicious payload is injected to exploit the vulnerability.\n  * cookie - Payload injected into the value of an HTTP cookie\n  * header - Payload injected into the header of an HTTP request\n  * parameter - Payload injected into the value of a query string\n  parameter\n  * arbitrary_url_param - Payload injected into the value of an\n  arbitrarily added query string parameter\n  * url_filename - Payload injected into the URL filename part\n  * url_folder - Payload injected into the URL folder part\n  * multipart_parameter - Payload is inserted into the value of a\n  parameter attribute within a multi-part message body (such as\n  the name of an uploaded file).\n  * <empty> - No payload to inject.\n',
  readOnly: true,
})

export type FindingInsertionPointSchema = Schema.Schema.Type<typeof FindingInsertionPointSchema>

export const MethodSchema = Schema.Literals([
  'GET',
  'OPTIONS',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
  'HEAD',
]).annotate({ description: 'HTTP method', readOnly: true })

export type MethodSchema = Schema.Schema.Type<typeof MethodSchema>

export const ReporterSchema = Schema.Struct({
  email: Schema.optionalKey(UserEmailSchema),
  id: Schema.optionalKey(UserIdSchema),
  name: Schema.optionalKey(UserNameSchema),
}).annotate({ description: 'Reporting user', readOnly: true })

export type ReporterSchema = Schema.Schema.Type<typeof ReporterSchema>

export const RequestsSchema = Schema.Array(
  Schema.Struct({
    request: Schema.optionalKey(Schema.String),
    response: Schema.optionalKey(Schema.String),
  }),
).annotate({ description: 'Request response pairs that produced the finding', readOnly: true })

export type RequestsSchema = Schema.Schema.Type<typeof RequestsSchema>

export const FindingSeveritySchema = Schema.Literals([10, 20, 30]).annotate({
  description:
    'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
})

export type FindingSeveritySchema = Schema.Schema.Type<typeof FindingSeveritySchema>

export const FindingStateSchema = Schema.Literals([
  'notfixed',
  'invalid',
  'accepted',
  'fixed',
]).annotate({
  description:
    'Finding state:\n  * notfixed - Issue can still be exploited\n  * invalid - Issue determined to be a false positive\n  * accepted - Issue will not be solved and the risk was accepted\n  * fixed - No problem here anymore\n',
})

export type FindingStateSchema = Schema.Schema.Type<typeof FindingStateSchema>

export const FindingSchema = Schema.Struct({
  assignee: Schema.optionalKey(AssigneeSchema),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User comment left on the finding.' }),
  ),
  cvss_score: Schema.optionalKey(FindingCVSSScoreSchema),
  cvss_vector: Schema.optionalKey(FindingCVSSVectorSchema),
  definition: Schema.optionalKey(DefinitionSchema),
  evidence: Schema.optionalKey(
    Schema.String.annotate({ description: 'Evidence for the finding.', readOnly: true }),
  ),
  extra: Schema.optionalKey(
    Schema.String.annotate({ description: 'Extra data for the finding.', readOnly: true }),
  ),
  fix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fix sugestion for the vulnerability and framework',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(IdSchema),
  insertion_point: Schema.optionalKey(FindingInsertionPointSchema),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'User labels for the finding.' }),
  ),
  last_found: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date time of the last time the vulnerability was found.',
      jsonSchemaExamples: ['2018-02-19T18:58:50.906015Z'],
      readOnly: true,
    }),
  ),
  method: Schema.optionalKey(MethodSchema),
  parameter: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vulnerable paramenter.', readOnly: true }),
  ),
  params: Schema.optionalKey(
    Schema.String.annotate({ description: 'Request parameters', readOnly: true }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Finding path.', readOnly: true }),
  ),
  reporter: Schema.optionalKey(ReporterSchema),
  requests: Schema.optionalKey(RequestsSchema),
  scans: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Scan ids where this finding was present.',
      readOnly: true,
    }),
  ),
  severity: Schema.optionalKey(FindingSeveritySchema),
  state: Schema.optionalKey(FindingStateSchema),
  target: Schema.optionalKey(TargetSimpleSchema),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full finding URL', readOnly: true }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value for parameter.', readOnly: true }),
  ),
})

export type FindingSchema = Schema.Schema.Type<typeof FindingSchema>

export const EventContentSchema = Schema.Union([
  UserSchema,
  TargetSchema,
  ScanSchema,
  FindingSchema,
]).annotate({ description: 'Event object.', readOnly: true })

export type EventContentSchema = Schema.Schema.Type<typeof EventContentSchema>

export const EventTypeSchema = Schema.Literals([
  'user_created',
  'user_deleted',
  'target_created',
  'target_deleted',
  'target_verified',
  'target_verification_failed',
  'scan_started',
  'scan_canceled',
  'scan_completed',
  'scan_failed',
  'finding_detected',
  'finding_fixed',
]).annotate({
  description:
    'Event type:\n- `user_created` new user added to account\n- `user_deleted` user deleted from account\n- `target_created` new target added to account\n- `target_deleted` target deleted from account\n- `target_verified` target ownership verified\n- `target_verification_failed` target ownership verification failed\n- `scan_started` scan started on target\n- `scan_canceled` scan on target canceled\n- `scan_completed` scan finished with successfuly\n- `scan_failed` scan finished unsuccessfuly\n- `finding_detected` new finding detected (not found before)\n- `finding_fixed` finding was fixed\n',
  jsonSchemaExamples: ['scan_started'],
  readOnly: true,
})

export type EventTypeSchema = Schema.Schema.Type<typeof EventTypeSchema>

export const EventObjectTypeSchema = Schema.Literals([
  'user',
  'target',
  'scan',
  'finding',
]).annotate({ description: 'Type of object in the event content.\n', readOnly: true })

export type EventObjectTypeSchema = Schema.Schema.Type<typeof EventObjectTypeSchema>

export const EventOccurredAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Date time of when the event occurred',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type EventOccurredAtSchema = Schema.Schema.Type<typeof EventOccurredAtSchema>

export const WebhookApiVersionSchema = Schema.Literal('v1').annotate({
  description: 'API version for the webhook',
})

export type WebhookApiVersionSchema = Schema.Schema.Type<typeof WebhookApiVersionSchema>

export const WebhookCheckCertSchema = Schema.Boolean.annotate({
  description: 'Verify webhook URL HTTPS certificate',
})

export type WebhookCheckCertSchema = Schema.Schema.Type<typeof WebhookCheckCertSchema>

export const WebhookURLSchema = Schema.String.annotate({
  description: 'URL to post events to (must be https)',
})

export type WebhookURLSchema = Schema.Schema.Type<typeof WebhookURLSchema>

export const WebhookSchema = Schema.Struct({
  api_version: Schema.optionalKey(WebhookApiVersionSchema),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  check_cert: Schema.optionalKey(WebhookCheckCertSchema),
  created: Schema.optionalKey(ChangedSchema),
  created_by: Schema.optionalKey(ChangedBySchema),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(NameSchema),
  url: WebhookURLSchema,
})

export type WebhookSchema = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookListSchema = Schema.Array(WebhookSchema)

export type WebhookListSchema = Schema.Schema.Type<typeof WebhookListSchema>

export const EventSchema = Schema.Struct({
  content: Schema.optionalKey(EventContentSchema),
  event_type: Schema.optionalKey(EventTypeSchema),
  id: Schema.optionalKey(IdSchema),
  object_type: Schema.optionalKey(EventObjectTypeSchema),
  ocurred_at: Schema.optionalKey(EventOccurredAtSchema),
  webhooks: Schema.optionalKey(WebhookListSchema),
}).annotate({ readOnly: true })

export type EventSchema = Schema.Schema.Type<typeof EventSchema>

export const FindingBulkIdsSchema = Schema.Struct({
  ids: Schema.Array(Schema.String).annotate({ description: 'Array of finding ids' }),
})

export type FindingBulkIdsSchema = Schema.Schema.Type<typeof FindingBulkIdsSchema>

export const FindingBulkRetestSchema = (() => {
  const M0 = FindingBulkIdsSchema
  const M1 = Schema.Struct({ scan_profile: Schema.optionalKey(ScanProfileSchema) })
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

export type FindingBulkRetestSchema = Schema.Schema.Type<typeof FindingBulkRetestSchema>

export const FindingUpdateSchema = Schema.Struct({
  assignee: Schema.optionalKey(AssigneeSchema),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User comment left on the finding.' }),
  ),
  cvss_score: Schema.optionalKey(FindingCVSSScoreSchema),
  cvss_vector: Schema.optionalKey(FindingCVSSVectorSchema),
  definition: Schema.optionalKey(DefinitionSchema),
  evidence: Schema.optionalKey(
    Schema.String.annotate({ description: 'Evidence for the finding.', readOnly: true }),
  ),
  extra: Schema.optionalKey(
    Schema.String.annotate({ description: 'Extra data for the finding.', readOnly: true }),
  ),
  fix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fix sugestion for the vulnerability and framework',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(IdSchema),
  insertion_point: Schema.optionalKey(FindingInsertionPointSchema),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'User labels for the finding.' }),
  ),
  last_found: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date time of the last time the vulnerability was found.',
      jsonSchemaExamples: ['2018-02-19T18:58:50.906015Z'],
      readOnly: true,
    }),
  ),
  method: Schema.optionalKey(MethodSchema),
  parameter: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vulnerable paramenter.', readOnly: true }),
  ),
  params: Schema.optionalKey(
    Schema.String.annotate({ description: 'Request parameters', readOnly: true }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Finding path.', readOnly: true }),
  ),
  reporter: Schema.optionalKey(ReporterSchema),
  requests: Schema.optionalKey(RequestsSchema),
  scans: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Scan ids where this finding was present.',
      readOnly: true,
    }),
  ),
  severity: Schema.optionalKey(FindingSeveritySchema),
  state: Schema.optionalKey(FindingStateSchema),
  target: Schema.optionalKey(TargetSimpleSchema),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full finding URL', readOnly: true }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value for parameter.', readOnly: true }),
  ),
})

export type FindingUpdateSchema = Schema.Schema.Type<typeof FindingUpdateSchema>

export const FindingBulkUpdateSchema = (() => {
  const M0 = FindingBulkIdsSchema
  const M1 = FindingUpdateSchema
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

export type FindingBulkUpdateSchema = Schema.Schema.Type<typeof FindingBulkUpdateSchema>

export const FrameworkSchema = Schema.Struct({
  desc: Schema.optionalKey(Schema.String.annotate({ description: 'Framework description' })),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(IdSchema),
})

export type FrameworkSchema = Schema.Schema.Type<typeof FrameworkSchema>

export const IntegrationFieldsSchema = Schema.Struct({
  heroku: Schema.optionalKey(Schema.Boolean),
  jira_cloud: Schema.optionalKey(Schema.Boolean),
  jira_server: Schema.optionalKey(Schema.Boolean),
  slack: Schema.optionalKey(Schema.Boolean),
})

export type IntegrationFieldsSchema = Schema.Schema.Type<typeof IntegrationFieldsSchema>

export const IntegrationsSchema = Schema.Struct({
  available: Schema.optionalKey(IntegrationFieldsSchema),
  installed: Schema.optionalKey(IntegrationFieldsSchema),
}).annotate({ description: 'Available and installed integrations' })

export type IntegrationsSchema = Schema.Schema.Type<typeof IntegrationsSchema>

export const AccountPlanIdSchema = Schema.String.annotate({
  description: 'Current plan id',
  jsonSchemaExamples: ['jMXUw-BE_2vd'],
  readOnly: true,
})

export type AccountPlanIdSchema = Schema.Schema.Type<typeof AccountPlanIdSchema>

export const InvoiceSchema = Schema.Struct({
  amount_due: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Amount remaining to pay in cents',
    }),
  ),
  amount_paid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Amount already paid in cents' }),
  ),
  currency_code: Schema.optionalKey(CurrencyCodeSchema),
  discounts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Discounted amount in cents',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Discount description' }),
        ),
      }),
    ),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Total amount in cents' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Charge description' }),
        ),
        discount_amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Discount amount in cents' }),
        ),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Units charged' }),
        ),
        tax_amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax amount in cents' }),
        ),
        unit_amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Price per unit in cents' }),
        ),
      }),
    ),
  ),
  plan: Schema.optionalKey(Schema.String.annotate({ description: 'Plan name' })),
  plan_id: Schema.optionalKey(AccountPlanIdSchema),
  sub_total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Price before taxes in cents' }),
  ),
  taxes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        tax_amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Amount of tax in cents' }),
        ),
        tax_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of applied tax' }),
        ),
        tax_rate: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Tax rate' }),
        ),
      }),
    ),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Price after taxes in cents' }),
  ),
})

export type InvoiceSchema = Schema.Schema.Type<typeof InvoiceSchema>

export const JiraIssueIdSchema = Schema.String.annotate({
  description: 'Jira issue id connected to this finding',
})

export type JiraIssueIdSchema = Schema.Schema.Type<typeof JiraIssueIdSchema>

export const JiraSelectiveSyncSchema = Schema.Boolean.annotate({
  description: 'Selective sync active for this finding.',
})

export type JiraSelectiveSyncSchema = Schema.Schema.Type<typeof JiraSelectiveSyncSchema>

export const JiraFindingSchema = Schema.Struct({
  issue_id: Schema.optionalKey(JiraIssueIdSchema),
  selective_sync: Schema.optionalKey(JiraSelectiveSyncSchema),
})

export type JiraFindingSchema = Schema.Schema.Type<typeof JiraFindingSchema>

export const JiraIssuePrioritySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira issue priority id', jsonSchemaExamples: ['3'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Jira issue priority name',
      jsonSchemaExamples: ['Medium'],
    }),
  ),
}).annotate({ description: 'Jira issue priority.' })

export type JiraIssuePrioritySchema = Schema.Schema.Type<typeof JiraIssuePrioritySchema>

export const JiraIssueStatusSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira issue status id', jsonSchemaExamples: ['10003'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Jira issue status name',
      jsonSchemaExamples: ['Backlog'],
    }),
  ),
}).annotate({ description: 'Jira issue status.' })

export type JiraIssueStatusSchema = Schema.Schema.Type<typeof JiraIssueStatusSchema>

export const JiraIssueTypeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira issue type id', jsonSchemaExamples: ['10003'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira issue type name', jsonSchemaExamples: ['Story'] }),
  ),
}).annotate({ description: 'Jira issue type.' })

export type JiraIssueTypeSchema = Schema.Schema.Type<typeof JiraIssueTypeSchema>

export const JiraProjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira project id', jsonSchemaExamples: ['10001'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira project name', jsonSchemaExamples: ['Project'] }),
  ),
}).annotate({ description: 'Jira project.' })

export type JiraProjectSchema = Schema.Schema.Type<typeof JiraProjectSchema>

export const JiraAllowJiraSchema = Schema.Boolean.annotate({
  description: 'Is this target allowed Jira integration.',
})

export type JiraAllowJiraSchema = Schema.Schema.Type<typeof JiraAllowJiraSchema>

export const JiraAutoSyncSchema = Schema.Boolean.annotate({
  description: 'Automatically synchronise all findings to Jira issues.',
})

export type JiraAutoSyncSchema = Schema.Schema.Type<typeof JiraAutoSyncSchema>

export const JiraIssueTypeIdSchema = Schema.String.annotate({
  description: 'Id of the issue type to be created in Jira.',
})

export type JiraIssueTypeIdSchema = Schema.Schema.Type<typeof JiraIssueTypeIdSchema>

export const JiraPriorityMappingSchema = Schema.Struct({
  '10': Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira priority that low severity findings should be mapped to.',
    }),
  ),
  '20': Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira priority that medium severity findings should be mapped to.',
    }),
  ),
  '30': Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira status that high severity findings should be mapped to.',
    }),
  ),
})

export type JiraPriorityMappingSchema = Schema.Schema.Type<typeof JiraPriorityMappingSchema>

export const JiraProjectIdSchema = Schema.String.annotate({
  description: 'Id of the Jira project where issues for this target will be created.',
})

export type JiraProjectIdSchema = Schema.Schema.Type<typeof JiraProjectIdSchema>

export const JiraStatusMappingSchema = Schema.Struct({
  accepted: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira status that `accepted` findings should be mapped to.',
    }),
  ),
  fixed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira status that `fixed` findings should be mapped to.',
    }),
  ),
  invalid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira status that `invalid` findings should be mapped to.',
    }),
  ),
  notfixed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira status that `notfixed` findings should be mapped to.',
    }),
  ),
})

export type JiraStatusMappingSchema = Schema.Schema.Type<typeof JiraStatusMappingSchema>

export const JiraScopeSchema = Schema.Struct({
  allow_jira: Schema.optionalKey(JiraAllowJiraSchema),
  auto_sync: Schema.optionalKey(JiraAutoSyncSchema),
  issue_type_id: Schema.optionalKey(JiraIssueTypeIdSchema),
  priority_mapping: Schema.optionalKey(JiraPriorityMappingSchema),
  project_id: Schema.optionalKey(JiraProjectIdSchema),
  status_mapping: Schema.optionalKey(JiraStatusMappingSchema),
})

export type JiraScopeSchema = Schema.Schema.Type<typeof JiraScopeSchema>

export const KeySchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  key: Schema.optionalKey(TokenSchema),
  name: Schema.optionalKey(IdSchema),
})

export type KeySchema = Schema.Schema.Type<typeof KeySchema>

export const LabelSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(NameSchema),
})

export type LabelSchema = Schema.Schema.Type<typeof LabelSchema>

export const UsernameSchema = Schema.String.annotate({
  jsonSchemaExamples: ['example@probely.com'],
})

export type UsernameSchema = Schema.Schema.Type<typeof UsernameSchema>

export const LoginSchema = Schema.Struct({ password: PasswordSchema, username: UsernameSchema })

export type LoginSchema = Schema.Schema.Type<typeof LoginSchema>

export const ScanDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'Date time of next scan' })

export type ScanDateTimeSchema = Schema.Schema.Type<typeof ScanDateTimeSchema>

export const RecurrenceSchema = Schema.Literals(['d', 'w', 'm', 'q', '']).annotate({
  description:
    "Scan recurrence:\n  * d - daily\n  * w - weekly\n  * m - monthly\n  * q - quarterly\n  * '' - no recurrence\n",
})

export type RecurrenceSchema = Schema.Schema.Type<typeof RecurrenceSchema>

export const ScheduledSchema = Schema.Struct({
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  date_time: Schema.optionalKey(ScanDateTimeSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled object id',
      jsonSchemaExamples: ['QJxMvgPebu0e'],
    }),
  ),
  recurrence: Schema.optionalKey(RecurrenceSchema),
  target: Schema.optionalKey(TargetSimpleSchema),
})

export type ScheduledSchema = Schema.Schema.Type<typeof ScheduledSchema>

export const SlackSchema = Schema.Struct({
  notify_finding_fixed: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of fixed findings.' }),
  notify_high_findings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of new high severity findings.' }),
  notify_low_findings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of new low severity findings.' }),
  notify_medium_findings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of new medium severity findings.' }),
  notify_scan_completed: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of completed scans.' }),
  notify_scan_started: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of started scans.' }),
  webhook_url: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Slack notification webhook url.',
  }),
}).annotate({ description: 'Options for slack notifications' })

export type SlackSchema = Schema.Schema.Type<typeof SlackSchema>

export const CouponsSchema = Schema.Array(Schema.String).annotate({
  description: 'Coupon ids',
  writeOnly: true,
})

export type CouponsSchema = Schema.Schema.Type<typeof CouponsSchema>

export const TargetIdsSchema = Schema.Array(IdSchema)

export type TargetIdsSchema = Schema.Schema.Type<typeof TargetIdsSchema>

export const SubscriptionSchema = Schema.Struct({
  coupon_ids: Schema.optionalKey(CouponsSchema),
  plan_id: Schema.optionalKey(AccountPlanIdSchema),
  target_ids: Schema.optionalKey(TargetIdsSchema),
})

export type SubscriptionSchema = Schema.Schema.Type<typeof SubscriptionSchema>

export const VulnerabilityDefinitionSchema = Schema.Struct({
  changed: Schema.optionalKey(ChangedSchema),
  desc: Schema.optionalKey(DescSchema),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(NameSchema),
}).annotate({ readOnly: true })

export type VulnerabilityDefinitionSchema = Schema.Schema.Type<typeof VulnerabilityDefinitionSchema>

export const EmailTokenSchema = Schema.String.annotate({
  description: 'Reset token received in the user email',
  jsonSchemaExamples: [
    'KJUUCY2VIVEHO5KJGVHQ====-PJZXGNKSGNQVSODFPJGQ====-GYZDKOI=-8065bfbf8a0192774f3f/',
  ],
})

export type EmailTokenSchema = Schema.Schema.Type<typeof EmailTokenSchema>

export const PaginationCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of objects in the response.',
  jsonSchemaExamples: [6],
})

export type PaginationCountSchema = Schema.Schema.Type<typeof PaginationCountSchema>

export const PaginationLengthSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
  .annotate({ description: 'Number of objects per page.', jsonSchemaExamples: [10] })

export type PaginationLengthSchema = Schema.Schema.Type<typeof PaginationLengthSchema>

export const PaginationPageSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
  .annotate({ description: 'Current page.', jsonSchemaExamples: [1] })

export type PaginationPageSchema = Schema.Schema.Type<typeof PaginationPageSchema>

export const PaginationPageTotalSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of pages.',
  jsonSchemaExamples: [1],
})

export type PaginationPageTotalSchema = Schema.Schema.Type<typeof PaginationPageTotalSchema>

export const TokenBodySchema = Schema.String.annotate({
  description: 'Authentication token',
  jsonSchemaExamples: [
    'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
  ],
})

export type TokenBodySchema = Schema.Schema.Type<typeof TokenBodySchema>

export const TtlSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Token time to live in seconds',
  jsonSchemaExamples: [31536000],
})

export type TtlSchema = Schema.Schema.Type<typeof TtlSchema>

export const VerificationTypeSchema = Schema.Literals(['dns', 'file']).annotate({
  description:
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
})

export type VerificationTypeSchema = Schema.Schema.Type<typeof VerificationTypeSchema>

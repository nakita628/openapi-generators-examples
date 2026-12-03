import * as v from 'valibot'

export const IdSchema = v.pipe(
  v.string(),
  v.description('Object id.'),
  v.metadata({ examples: ['jMXUw-BE_2vd'], readOnly: true }),
)

export type IdSchema = v.InferOutput<typeof IdSchema>

export const TokenSchema = v.pipe(
  v.string(),
  v.description('Authentication token'),
  v.metadata({
    examples: [
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
    ],
    readOnly: true,
  }),
)

export type TokenSchema = v.InferOutput<typeof TokenSchema>

export const NameSchema = v.pipe(
  v.optional(v.string(), ''),
  v.description('Custom name for the resource'),
  v.metadata({ examples: ['Object name'] }),
)

export type NameSchema = v.InferOutput<typeof NameSchema>

export const APIKeySchema = v.pipe(
  v.partial(v.object({ id: IdSchema, key: TokenSchema, name: NameSchema })),
  v.description('API Key object'),
)

export type APIKeySchema = v.InferOutput<typeof APIKeySchema>

export const AccountAutoCollectionSchema = v.pipe(
  v.picklist(['on', 'off']),
  v.description('Collection for the next billing period is autommatic/manual'),
  v.metadata({ examples: ['on'], readOnly: true }),
)

export type AccountAutoCollectionSchema = v.InferOutput<typeof AccountAutoCollectionSchema>

export const AccountBalanceSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Account balance in cents'),
  v.metadata({ examples: [0] }),
)

export type AccountBalanceSchema = v.InferOutput<typeof AccountBalanceSchema>

export const CurrencyCodeSchema = v.pipe(
  v.string(),
  v.description('3 letter currency code'),
  v.metadata({ examples: ['EUR'] }),
)

export type CurrencyCodeSchema = v.InferOutput<typeof CurrencyCodeSchema>

export const FreeTargetQuantitySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Number of free targets'),
  v.metadata({ examples: [3] }),
)

export type FreeTargetQuantitySchema = v.InferOutput<typeof FreeTargetQuantitySchema>

export const HasUsedTrialSchema = v.pipe(
  v.boolean(),
  v.description("Has account used up it's trial"),
  v.metadata({ examples: [true] }),
)

export type HasUsedTrialSchema = v.InferOutput<typeof HasUsedTrialSchema>

export const AccountNextBillingAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date of next billing'),
  v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
)

export type AccountNextBillingAtSchema = v.InferOutput<typeof AccountNextBillingAtSchema>

export const PlanAllowedScanProfilesSchema = v.pipe(
  v.array(v.pipe(v.string(), v.metadata({ examples: ['normal'] }))),
  v.description('List of scan profiles allowed by the plan'),
)

export type PlanAllowedScanProfilesSchema = v.InferOutput<typeof PlanAllowedScanProfilesSchema>

export const PlanChargeModelSchema = v.pipe(
  v.picklist(['per_unit', 'flat_fee']),
  v.description(
    '* per_unit - each target is paid independently\n* flat_fee - targets are paid as a pool\n',
  ),
  v.metadata({ examples: ['per_unit'], readOnly: true }),
)

export type PlanChargeModelSchema = v.InferOutput<typeof PlanChargeModelSchema>

export const DescSchema = v.pipe(
  v.optional(v.string(), ''),
  v.description('Custom description for the resource'),
  v.metadata({ examples: ['Object description'] }),
)

export type DescSchema = v.InferOutput<typeof DescSchema>

export const PlanIsTrialSchema = v.pipe(
  v.boolean(),
  v.description('Is this a trial plan'),
  v.metadata({ examples: [false] }),
)

export type PlanIsTrialSchema = v.InferOutput<typeof PlanIsTrialSchema>

export const BillingPeriodSchema = v.pipe(
  v.string(),
  v.description('Number of of period unit between charges'),
  v.metadata({ examples: [1] }),
)

export type BillingPeriodSchema = v.InferOutput<typeof BillingPeriodSchema>

export const BillingPeriodUnitSchema = v.pipe(
  v.picklist(['month', 'year']),
  v.description('Unit of billing period'),
)

export type BillingPeriodUnitSchema = v.InferOutput<typeof BillingPeriodUnitSchema>

export const PriceSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Price in cents'),
  v.metadata({ examples: [5000] }),
)

export type PriceSchema = v.InferOutput<typeof PriceSchema>

export const PlanSchema = v.partial(
  v.object({
    allowed_scan_profiles: PlanAllowedScanProfilesSchema,
    charge_model: PlanChargeModelSchema,
    currency_code: CurrencyCodeSchema,
    description: DescSchema,
    id: IdSchema,
    is_trial: PlanIsTrialSchema,
    name: NameSchema,
    period: BillingPeriodSchema,
    period_unit: BillingPeriodUnitSchema,
    price: PriceSchema,
  }),
)

export type PlanSchema = v.InferOutput<typeof PlanSchema>

export const PlanTargetQuantitySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Number of subscribed targets'),
  v.metadata({ examples: [3] }),
)

export type PlanTargetQuantitySchema = v.InferOutput<typeof PlanTargetQuantitySchema>

export const PoolSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Maximum number of subscribed target for pool plans'),
  v.metadata({ examples: [5] }),
)

export type PoolSizeSchema = v.InferOutput<typeof PoolSizeSchema>

export const AccountStatusSchema = v.pipe(
  v.picklist(['active', 'trial_ended', 'canceled']),
  v.description(
    '* active - active subscription, either trial or paying\n* trial_ended - trial ended and subscription was discontinued\n* canceled - subscription canceled\n',
  ),
  v.metadata({ examples: ['active'], readOnly: true }),
)

export type AccountStatusSchema = v.InferOutput<typeof AccountStatusSchema>

export const TrialEndSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Trial termination date'),
  v.metadata({ examples: ['2018-01-31T16:32:52.226652Z'] }),
)

export type TrialEndSchema = v.InferOutput<typeof TrialEndSchema>

export const AccountSchema = v.partial(
  v.object({
    auto_collection: AccountAutoCollectionSchema,
    balance: AccountBalanceSchema,
    balance_currency_code: CurrencyCodeSchema,
    free_target_quantity: FreeTargetQuantitySchema,
    has_used_trial: HasUsedTrialSchema,
    heroku: v.pipe(v.boolean(), v.description('Heroku accounts (for future use)')),
    next_billing_at: AccountNextBillingAtSchema,
    plan: PlanSchema,
    plan_target_quantity: PlanTargetQuantitySchema,
    pool_size: PoolSizeSchema,
    status: AccountStatusSchema,
    trialEnd: TrialEndSchema,
  }),
)

export type AccountSchema = v.InferOutput<typeof AccountSchema>

export const ActionSchema = v.partial(
  v.object({
    action: v.pipe(
      v.union([v.null(), v.literal('trial'), v.literal('plan'), v.literal('subscribe')]),
      v.description(
        'Action to enable targets:\n* null - no action required\n* trial - start a trial\n* plan - select a plan to subscribe\n* subscribe - add target to subscribed plan\n',
      ),
    ),
  }),
)

export type ActionSchema = v.InferOutput<typeof ActionSchema>

export const ActionsSchema = v.array(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist([
          'edit',
          'delete',
          'trial',
          'plan',
          'subscribe',
          'unsubscribe',
          'archive',
          'activate',
        ]),
        v.description(
          'Actions are:\n* edit - edit target\n* delete - delete target\n* trial - start a trial with this target\n* plan - select a subscipition plan with this target\n* subscribe - add target to subscribed plan\n* unsubscribe - remove target from subscription\n* archive - archive target\n* activate - unarchive target\n',
        ),
      ),
      label: v.pipe(v.string(), v.description('Label or the action')),
    }),
  ),
)

export type ActionsSchema = v.InferOutput<typeof ActionsSchema>

export const ChangedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Date time of the last change'),
  v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
)

export type ChangedSchema = v.InferOutput<typeof ChangedSchema>

export const UserEmailSchema = v.pipe(
  v.string(),
  v.description(
    "User's email (changing this resets the user's password and revokes existing tokens)",
  ),
  v.metadata({ examples: ['example@probely.com'] }),
)

export type UserEmailSchema = v.InferOutput<typeof UserEmailSchema>

export const UserIdSchema = v.pipe(
  v.string(),
  v.description("User's id"),
  v.metadata({ examples: ['jMXUw-BE_2vd'] }),
)

export type UserIdSchema = v.InferOutput<typeof UserIdSchema>

export const UserNameSchema = v.pipe(
  v.string(),
  v.description("User's name"),
  v.metadata({ examples: ['Henrique Cimento'] }),
)

export type UserNameSchema = v.InferOutput<typeof UserNameSchema>

export const ChangedBySchema = v.pipe(
  v.partial(v.object({ email: UserEmailSchema, id: UserIdSchema, name: UserNameSchema })),
  v.description('User that last modified the object'),
  v.metadata({ readOnly: true }),
)

export type ChangedBySchema = v.InferOutput<typeof ChangedBySchema>

export const ActivitySchema = v.partial(
  v.object({
    change: v.pipe(
      v.union([
        v.literal('created'),
        v.literal('comment'),
        v.literal('found'),
        v.literal('changed'),
      ]),
      v.description(
        'Type of change:\n  * created - First time the issue is found\n  * comment - User left a comment in the timeline\n  * found - Found again in a later scan\n  * changed - One of the parameters of the finding was changed\n   (e.g. severity)\n',
      ),
    ),
    changed: ChangedSchema,
    changed_by: ChangedBySchema,
    field: v.pipe(v.string(), v.description('Field that was changed')),
    old_value: v.pipe(v.string(), v.description('Previous value')),
    value: v.pipe(v.string(), v.description('New value')),
  }),
)

export type ActivitySchema = v.InferOutput<typeof ActivitySchema>

export const CookiesSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Cookie name.'),
          v.metadata({ examples: ['cookie_1'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('Cookie value.'),
          v.metadata({ examples: ['cookie_value'] }),
        ),
      }),
    ),
  ),
  v.description('Custom cookies name/value pairs'),
)

export type CookiesSchema = v.InferOutput<typeof CookiesSchema>

export const HeadersSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Header name.'),
          v.metadata({ examples: ['X-Custom-Header'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('Header value.'),
          v.metadata({ examples: ['XXXXX'] }),
        ),
      }),
    ),
  ),
  v.description('Custom headers name value pairs'),
)

export type HeadersSchema = v.InferOutput<typeof HeadersSchema>

export const HostSchema = v.pipe(v.string(), v.description('Fully qualified hostname'))

export type HostSchema = v.InferOutput<typeof HostSchema>

export const IncludeSchema = v.pipe(v.boolean(), v.description('Use this asset in scans.'))

export type IncludeSchema = v.InferOutput<typeof IncludeSchema>

export const FrameworkNamesSchema = v.pipe(
  v.string(),
  v.description('Framework/Software name.'),
  v.metadata({ examples: ['nginx'] }),
)

export type FrameworkNamesSchema = v.InferOutput<typeof FrameworkNamesSchema>

export const StackSchema = v.pipe(
  v.array(FrameworkNamesSchema),
  v.description('List of frameworks detected on this resource'),
  v.metadata({ readOnly: true }),
)

export type StackSchema = v.InferOutput<typeof StackSchema>

export const VerificationDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Verification date time'),
  v.metadata({ examples: ['2018-01-31T16:32:52.226652Z'], readOnly: true }),
)

export type VerificationDateSchema = v.InferOutput<typeof VerificationDateSchema>

export const VerificationLastErrorSchema = v.pipe(
  v.string(),
  v.description('Reason for last verification failure.'),
  v.metadata({ readOnly: true }),
)

export type VerificationLastErrorSchema = v.InferOutput<typeof VerificationLastErrorSchema>

export const VerificationMethodSchema = v.pipe(
  v.picklist(['dns', 'file']),
  v.description(
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  ),
  v.metadata({ readOnly: true }),
)

export type VerificationMethodSchema = v.InferOutput<typeof VerificationMethodSchema>

export const VerificationTokenSchema = v.pipe(
  v.string(),
  v.description('Token used to verify'),
  v.metadata({ examples: ['a38351cb-ede8-4dc8-9366-80d3a7042d9a'], readOnly: true }),
)

export type VerificationTokenSchema = v.InferOutput<typeof VerificationTokenSchema>

export const VerifiedSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Has resource ownership been verified'),
  v.metadata({ readOnly: true }),
)

export type VerifiedSchema = v.InferOutput<typeof VerifiedSchema>

export const AssetSchema = v.pipe(
  v.partial(
    v.object({
      changed: ChangedSchema,
      changed_by: ChangedBySchema,
      cookies: CookiesSchema,
      desc: DescSchema,
      headers: HeadersSchema,
      host: HostSchema,
      id: IdSchema,
      include: IncludeSchema,
      name: NameSchema,
      stack: StackSchema,
      verification_date: VerificationDateSchema,
      verification_last_error: VerificationLastErrorSchema,
      verification_method: VerificationMethodSchema,
      verification_token: VerificationTokenSchema,
      verified: VerifiedSchema,
    }),
  ),
  v.description('Secondary domain of a target'),
)

export type AssetSchema = v.InferOutput<typeof AssetSchema>

export const AssigneeSchema = v.pipe(
  v.partial(v.object({ email: UserEmailSchema, id: UserIdSchema, name: UserNameSchema })),
  v.description('Assigned user'),
)

export type AssigneeSchema = v.InferOutput<typeof AssigneeSchema>

export const PasswordSchema = v.pipe(v.string(), v.metadata({ examples: ['dolphins'] }))

export type PasswordSchema = v.InferOutput<typeof PasswordSchema>

export const BasicAuthUsernameSchema = v.pipe(
  v.string(),
  v.description('Username'),
  v.metadata({ examples: ['probely'] }),
)

export type BasicAuthUsernameSchema = v.InferOutput<typeof BasicAuthUsernameSchema>

export const BasicAuthSchema = v.pipe(
  v.partial(v.object({ password: PasswordSchema, username: BasicAuthUsernameSchema })),
  v.description('Basic authentication credentials'),
)

export type BasicAuthSchema = v.InferOutput<typeof BasicAuthSchema>

export const AddressSchema = v.pipe(v.string(), v.description('Address'))

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const CitySchema = v.pipe(
  v.string(),
  v.description('City'),
  v.metadata({ examples: ['Munich'] }),
)

export type CitySchema = v.InferOutput<typeof CitySchema>

export const CountrySchema = v.pipe(
  v.string(),
  v.description('ISO 3166 alpha-2 country code'),
  v.metadata({ examples: ['DE'] }),
)

export type CountrySchema = v.InferOutput<typeof CountrySchema>

export const EmailSchema = v.pipe(v.string(), v.description('Contact email'))

export type EmailSchema = v.InferOutput<typeof EmailSchema>

export const FirstNameSchema = v.pipe(v.string(), v.description('First name'))

export type FirstNameSchema = v.InferOutput<typeof FirstNameSchema>

export const LastNameSchema = v.pipe(v.string(), v.description('Last name'))

export type LastNameSchema = v.InferOutput<typeof LastNameSchema>

export const RegistrationNumberSchema = v.pipe(
  v.string(),
  v.description('Company registration number'),
)

export type RegistrationNumberSchema = v.InferOutput<typeof RegistrationNumberSchema>

export const VatSchema = v.pipe(v.string(), v.description('Company VAT registration number'))

export type VatSchema = v.InferOutput<typeof VatSchema>

export const ZipCodeSchema = v.pipe(v.string(), v.description('Address ZIP code'))

export type ZipCodeSchema = v.InferOutput<typeof ZipCodeSchema>

export const BillingSchema = v.object({
  address: AddressSchema,
  city: CitySchema,
  country: CountrySchema,
  email: EmailSchema,
  first_name: FirstNameSchema,
  last_name: LastNameSchema,
  other: v.optional(v.pipe(v.string(), v.description('Extra data'))),
  reg_number: v.optional(RegistrationNumberSchema),
  vat_number: VatSchema,
  zip: ZipCodeSchema,
})

export type BillingSchema = v.InferOutput<typeof BillingSchema>

export const CreatedBySchema = v.pipe(
  v.partial(v.object({ email: UserEmailSchema, id: UserIdSchema, name: UserNameSchema })),
  v.description('User that created the object'),
  v.metadata({ readOnly: true }),
)

export type CreatedBySchema = v.InferOutput<typeof CreatedBySchema>

export const DefinitionSchema = v.pipe(
  v.partial(
    v.object({
      desc: v.pipe(v.string(), v.description('Vulnerability definition description.')),
      id: v.pipe(v.string(), v.description('Vulnerability definition id.')),
      name: v.pipe(v.string(), v.description('Vulnerability definition name.')),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type DefinitionSchema = v.InferOutput<typeof DefinitionSchema>

export const UserIsActiveSchema = v.pipe(
  v.boolean(),
  v.description('Deleted users are marked as not active'),
)

export type UserIsActiveSchema = v.InferOutput<typeof UserIsActiveSchema>

export const UserIsAdminSchema = v.pipe(
  v.boolean(),
  v.description('Account admin'),
  v.metadata({ readOnly: true }),
)

export type UserIsAdminSchema = v.InferOutput<typeof UserIsAdminSchema>

export const UserIsBillingAdminSchema = v.pipe(
  v.boolean(),
  v.description('Billing contact for the account'),
)

export type UserIsBillingAdminSchema = v.InferOutput<typeof UserIsBillingAdminSchema>

export const UserTitleSchema = v.picklist([
  'ceo',
  'cto',
  'cso',
  'seceng',
  'dev',
  'devop',
  'manager',
  'other',
])

export type UserTitleSchema = v.InferOutput<typeof UserTitleSchema>

export const UserSchema = v.partial(
  v.object({
    changed: ChangedSchema,
    changed_by: ChangedBySchema,
    email: UserEmailSchema,
    id: IdSchema,
    is_active: UserIsActiveSchema,
    is_admin: UserIsAdminSchema,
    is_billing_admin: UserIsBillingAdminSchema,
    name: UserNameSchema,
    title: UserTitleSchema,
  }),
)

export type UserSchema = v.InferOutput<typeof UserSchema>

export const ScanProfileSchema = v.pipe(
  v.optional(v.picklist(['safe', 'normal', 'full', 'lightning']), 'normal'),
  v.description(
    "* lightning - fast simple scan\n* normal - default profile\n* full - does everything the default profile does and adds boolean based\nSQL injection tests\n* safe - doesn't use any content changing methods (no POST, DELETE, etc)\nand tries fewer payloads for SQL injection tests\n",
  ),
  v.metadata({ examples: ['normal'] }),
)

export type ScanProfileSchema = v.InferOutput<typeof ScanProfileSchema>

export const ConnectedTargetSchema = v.pipe(
  v.string(),
  v.description('Id of the connected target in a multi-environment targets.\n'),
)

export type ConnectedTargetSchema = v.InferOutput<typeof ConnectedTargetSchema>

export const EnabledSchema = v.pipe(
  v.boolean(),
  v.description(
    "Certain operations (e.g. changing a target's `type`) may require going through billing. Until the change is reverted or the billing is settled.\n",
  ),
  v.metadata({ readOnly: true }),
)

export type EnabledSchema = v.InferOutput<typeof EnabledSchema>

export const EnvironmentSchema = v.pipe(
  v.optional(v.picklist(['testing', 'production']), 'testing'),
  v.description('Multi-environment targets can identify environments using this property.\n'),
)

export type EnvironmentSchema = v.InferOutput<typeof EnvironmentSchema>

export const ReportTypeSchema = v.pipe(
  v.picklist(['default', 'owasp', 'pci']),
  v.description(
    '* default - default report, no extra information added\n* owasp - adds table on OWASP Top 10 most critical web application risks\n* pci - adds table on PCI requirements\n',
  ),
)

export type ReportTypeSchema = v.InferOutput<typeof ReportTypeSchema>

export const FormLoginSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Field name/id'),
          v.metadata({ examples: ['username'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('Field input'),
          v.metadata({ examples: ['probely'] }),
        ),
      }),
    ),
  ),
  v.description('Form login field name, field input pairs'),
)

export type FormLoginSchema = v.InferOutput<typeof FormLoginSchema>

export const FormLoginCheckPatternSchema = v.pipe(
  v.optional(v.string(), ''),
  v.description('Pattern to check successful authentication (not used)'),
)

export type FormLoginCheckPatternSchema = v.InferOutput<typeof FormLoginCheckPatternSchema>

export const FormLoginUrlSchema = v.pipe(
  v.optional(v.string(), ''),
  v.description('URL for the form login'),
  v.metadata({ examples: ['https://app.probely.com/'] }),
)

export type FormLoginUrlSchema = v.InferOutput<typeof FormLoginUrlSchema>

export const HasBasicAuthSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Use basic authentication in scan'),
  v.metadata({ examples: [true] }),
)

export type HasBasicAuthSchema = v.InferOutput<typeof HasBasicAuthSchema>

export const HasFormLoginSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Does the resource use form login'),
  v.metadata({ examples: [true] }),
)

export type HasFormLoginSchema = v.InferOutput<typeof HasFormLoginSchema>

export const SiteHostSchema = v.pipe(
  v.optional(v.string(), ''),
  v.description('Site host'),
  v.metadata({ examples: ['app.probely.com'], readOnly: true }),
)

export type SiteHostSchema = v.InferOutput<typeof SiteHostSchema>

export const SiteUrlSchema = v.pipe(
  v.optional(v.pipe(v.string(), v.url()), ''),
  v.description(
    'Site URL, it should include the path if the site is not located at the root. This URL can only be set once.\n',
  ),
  v.metadata({ examples: ['https://app.probely.com'] }),
)

export type SiteUrlSchema = v.InferOutput<typeof SiteUrlSchema>

export const WhitelistSchema = v.array(
  v.pipe(
    v.string(),
    v.description('Paths that the spider should visit that are not directly accessible\n'),
    v.metadata({ examples: ['/private/path/'] }),
  ),
)

export type WhitelistSchema = v.InferOutput<typeof WhitelistSchema>

export const SiteSchema = v.pipe(
  v.partial(
    v.object({
      basic_auth: BasicAuthSchema,
      changed: ChangedSchema,
      changed_by: ChangedBySchema,
      cookies: CookiesSchema,
      desc: DescSchema,
      form_login: FormLoginSchema,
      form_login_check_pattern: FormLoginCheckPatternSchema,
      form_login_url: FormLoginUrlSchema,
      has_basic_auth: HasBasicAuthSchema,
      has_form_login: HasFormLoginSchema,
      headers: HeadersSchema,
      host: SiteHostSchema,
      id: IdSchema,
      name: NameSchema,
      stack: StackSchema,
      url: SiteUrlSchema,
      verification_date: VerificationDateSchema,
      verification_last_error: VerificationLastErrorSchema,
      verification_method: VerificationMethodSchema,
      verification_token: VerificationTokenSchema,
      verified: VerifiedSchema,
      whitelist: WhitelistSchema,
    }),
  ),
  v.description('Main resource associated with a target'),
)

export type SiteSchema = v.InferOutput<typeof SiteSchema>

export const TargetTypeSchema = v.pipe(
  v.optional(v.picklist(['free', 'single', 'multi']), 'single'),
  v.description(
    'The type of a target determines what the limitations imposed on a\ntarget.\n* free - Every account is allowed to have 5 free targets, these targets\ndo not need to be verified but can only perform lightning\nscans.\n* single - Single environment targets need to be verified but are\nallowed to run any type of scan allowed by the plan.\n* multi - Multi environment targets are used when you want\nto scan the same application in different environments.\n',
  ),
)

export type TargetTypeSchema = v.InferOutput<typeof TargetTypeSchema>

export const TargetSchema = v.partial(
  v.object({
    allowed_scan_profiles: v.pipe(
      v.array(
        v.partial(
          v.object({
            id: ScanProfileSchema,
            name: v.pipe(v.string(), v.description('Name of the scan profile.')),
          }),
        ),
      ),
      v.description('Valid scan profiles for the target.'),
      v.metadata({ readOnly: true }),
    ),
    assets: v.pipe(
      v.array(AssetSchema),
      v.description('Secondary domains that should be scanned'),
      v.metadata({ readOnly: true }),
    ),
    changed: ChangedSchema,
    changed_by: ChangedBySchema,
    connected_target: ConnectedTargetSchema,
    enabled: EnabledSchema,
    environment: EnvironmentSchema,
    id: IdSchema,
    labels: v.pipe(
      v.array(v.string()),
      v.description(
        'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
      ),
    ),
    name: NameSchema,
    report_type: ReportTypeSchema,
    scan_profile: ScanProfileSchema,
    site: SiteSchema,
    type: TargetTypeSchema,
  }),
)

export type TargetSchema = v.InferOutput<typeof TargetSchema>

export const ScanCompletedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Date time of scan completion'),
  v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
)

export type ScanCompletedSchema = v.InferOutput<typeof ScanCompletedSchema>

export const CreatedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Date time of creation'),
  v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
)

export type CreatedSchema = v.InferOutput<typeof CreatedSchema>

export const ScanStartedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Date time of scan start'),
  v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
)

export type ScanStartedSchema = v.InferOutput<typeof ScanStartedSchema>

export const ScanStatusSchema = v.pipe(
  v.picklist([
    'queued',
    'started',
    'under_review',
    'completed',
    'completed_with_errors',
    'failed',
    'canceled',
    'canceling',
  ]),
  v.description(
    'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
  ),
)

export type ScanStatusSchema = v.InferOutput<typeof ScanStatusSchema>

export const TargetSimpleSchema = v.pipe(
  v.partial(
    v.object({
      desc: DescSchema,
      id: IdSchema,
      name: NameSchema,
      stack: StackSchema,
      url: v.pipe(v.string(), v.description("Target's site URL")),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type TargetSimpleSchema = v.InferOutput<typeof TargetSimpleSchema>

export const ScanSchema = v.partial(
  v.object({
    changed: ChangedSchema,
    changed_by: ChangedBySchema,
    completed: ScanCompletedSchema,
    crawler: v.pipe(
      v.partial(
        v.object({
          error: v.pipe(
            v.array(v.string()),
            v.description('List of possible errors from the crawler'),
          ),
          state: v.pipe(
            v.picklist(['started', 'ended']),
            v.description('The current state of the crawler'),
          ),
          status: v.pipe(
            v.partial(
              v.object({
                '0': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of crawled URLs'),
                ),
                '1': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of URLs in the queue'),
                ),
              }),
            ),
            v.description('The number of crawled URLs and total number of URLs in the queue'),
          ),
          warning: v.pipe(
            v.array(v.string()),
            v.description('List of possible warnings from the crawler'),
          ),
        }),
      ),
      v.description('Information on the status of the crawling step of the scanning process'),
    ),
    created: CreatedSchema,
    created_by: CreatedBySchema,
    fingerprinter: v.pipe(
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of detected frameworks/software on the target'),
          ),
          error: v.pipe(
            v.array(v.string()),
            v.description('List of possible errors from the fingerprinter'),
          ),
          state: v.pipe(
            v.picklist(['started', 'ended']),
            v.description('The current state of the fingerprinter'),
          ),
          warning: v.pipe(
            v.array(v.string()),
            v.description('List of possible warnings from the fingerprinter'),
          ),
        }),
      ),
      v.description('Information on the status of the crawling step of the scanning process'),
    ),
    highs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of high severity findings in this scan'),
    ),
    id: IdSchema,
    lows: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of low severity findings in this scan'),
    ),
    mediums: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of medium severity findings in this scan'),
    ),
    scan_profile: ScanProfileSchema,
    scanner: v.pipe(
      v.partial(
        v.object({
          error: v.pipe(
            v.array(v.string()),
            v.description('List of possible errors from the scanner'),
          ),
          state: v.pipe(
            v.picklist(['started', 'ended']),
            v.description('The current state of the scanner'),
          ),
          status: v.pipe(
            v.partial(
              v.object({
                '0': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of completed tasks'),
                ),
                '1': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of tasks in the queue'),
                ),
              }),
            ),
            v.description(
              'The number of scanner tasks completed and total number of tasks in the queue',
            ),
          ),
          warning: v.pipe(
            v.array(v.string()),
            v.description('List of possible warnings from the scanner'),
          ),
        }),
      ),
      v.description(
        'Information on the status of the search for vulnerabilities of the scanning process',
      ),
    ),
    started: ScanStartedSchema,
    status: ScanStatusSchema,
    target: TargetSimpleSchema,
  }),
)

export type ScanSchema = v.InferOutput<typeof ScanSchema>

export const FindingCVSSScoreSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.description('CVSS score'),
  v.metadata({ examples: [6.5], readOnly: true }),
)

export type FindingCVSSScoreSchema = v.InferOutput<typeof FindingCVSSScoreSchema>

export const FindingCVSSVectorSchema = v.pipe(
  v.string(),
  v.description('CVSS vector'),
  v.metadata({ examples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N'], readOnly: true }),
)

export type FindingCVSSVectorSchema = v.InferOutput<typeof FindingCVSSVectorSchema>

export const FindingInsertionPointSchema = v.pipe(
  v.picklist(['cookie', 'header', 'parameter', 'arbitrary_url_param_name', 'url_path_folder', '']),
  v.description(
    'An insertion point is the place in the HTTP request where the\nmalicious payload is injected to exploit the vulnerability.\n  * cookie - Payload injected into the value of an HTTP cookie\n  * header - Payload injected into the header of an HTTP request\n  * parameter - Payload injected into the value of a query string\n  parameter\n  * arbitrary_url_param - Payload injected into the value of an\n  arbitrarily added query string parameter\n  * url_filename - Payload injected into the URL filename part\n  * url_folder - Payload injected into the URL folder part\n  * multipart_parameter - Payload is inserted into the value of a\n  parameter attribute within a multi-part message body (such as\n  the name of an uploaded file).\n  * <empty> - No payload to inject.\n',
  ),
  v.metadata({ readOnly: true }),
)

export type FindingInsertionPointSchema = v.InferOutput<typeof FindingInsertionPointSchema>

export const MethodSchema = v.pipe(
  v.picklist(['GET', 'OPTIONS', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD']),
  v.description('HTTP method'),
  v.metadata({ readOnly: true }),
)

export type MethodSchema = v.InferOutput<typeof MethodSchema>

export const ReporterSchema = v.pipe(
  v.partial(v.object({ email: UserEmailSchema, id: UserIdSchema, name: UserNameSchema })),
  v.description('Reporting user'),
  v.metadata({ readOnly: true }),
)

export type ReporterSchema = v.InferOutput<typeof ReporterSchema>

export const RequestsSchema = v.pipe(
  v.array(v.partial(v.object({ request: v.string(), response: v.string() }))),
  v.description('Request response pairs that produced the finding'),
  v.metadata({ readOnly: true }),
)

export type RequestsSchema = v.InferOutput<typeof RequestsSchema>

export const FindingSeveritySchema = v.pipe(
  v.union([v.literal(10), v.literal(20), v.literal(30)]),
  v.description(
    'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
  ),
)

export type FindingSeveritySchema = v.InferOutput<typeof FindingSeveritySchema>

export const FindingStateSchema = v.pipe(
  v.picklist(['notfixed', 'invalid', 'accepted', 'fixed']),
  v.description(
    'Finding state:\n  * notfixed - Issue can still be exploited\n  * invalid - Issue determined to be a false positive\n  * accepted - Issue will not be solved and the risk was accepted\n  * fixed - No problem here anymore\n',
  ),
)

export type FindingStateSchema = v.InferOutput<typeof FindingStateSchema>

export const FindingSchema = v.partial(
  v.object({
    assignee: AssigneeSchema,
    changed: ChangedSchema,
    changed_by: ChangedBySchema,
    comment: v.pipe(v.string(), v.description('User comment left on the finding.')),
    cvss_score: FindingCVSSScoreSchema,
    cvss_vector: FindingCVSSVectorSchema,
    definition: DefinitionSchema,
    evidence: v.pipe(
      v.string(),
      v.description('Evidence for the finding.'),
      v.metadata({ readOnly: true }),
    ),
    extra: v.pipe(
      v.string(),
      v.description('Extra data for the finding.'),
      v.metadata({ readOnly: true }),
    ),
    fix: v.pipe(
      v.string(),
      v.description('Fix sugestion for the vulnerability and framework'),
      v.metadata({ readOnly: true }),
    ),
    id: IdSchema,
    insertion_point: FindingInsertionPointSchema,
    labels: v.pipe(v.array(v.string()), v.description('User labels for the finding.')),
    last_found: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date time of the last time the vulnerability was found.'),
      v.metadata({ examples: ['2018-02-19T18:58:50.906015Z'], readOnly: true }),
    ),
    method: MethodSchema,
    parameter: v.pipe(
      v.string(),
      v.description('Vulnerable paramenter.'),
      v.metadata({ readOnly: true }),
    ),
    params: v.pipe(v.string(), v.description('Request parameters'), v.metadata({ readOnly: true })),
    path: v.pipe(v.string(), v.description('Finding path.'), v.metadata({ readOnly: true })),
    reporter: ReporterSchema,
    requests: RequestsSchema,
    scans: v.pipe(
      v.array(v.string()),
      v.description('Scan ids where this finding was present.'),
      v.metadata({ readOnly: true }),
    ),
    severity: FindingSeveritySchema,
    state: FindingStateSchema,
    target: TargetSimpleSchema,
    url: v.pipe(v.string(), v.description('Full finding URL'), v.metadata({ readOnly: true })),
    value: v.pipe(
      v.string(),
      v.description('Value for parameter.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type FindingSchema = v.InferOutput<typeof FindingSchema>

export const EventContentSchema = v.pipe(
  v.union([UserSchema, TargetSchema, ScanSchema, FindingSchema]),
  v.description('Event object.'),
  v.metadata({ readOnly: true }),
)

export type EventContentSchema = v.InferOutput<typeof EventContentSchema>

export const EventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Event type:\n- `user_created` new user added to account\n- `user_deleted` user deleted from account\n- `target_created` new target added to account\n- `target_deleted` target deleted from account\n- `target_verified` target ownership verified\n- `target_verification_failed` target ownership verification failed\n- `scan_started` scan started on target\n- `scan_canceled` scan on target canceled\n- `scan_completed` scan finished with successfuly\n- `scan_failed` scan finished unsuccessfuly\n- `finding_detected` new finding detected (not found before)\n- `finding_fixed` finding was fixed\n',
  ),
  v.metadata({ examples: ['scan_started'], readOnly: true }),
)

export type EventTypeSchema = v.InferOutput<typeof EventTypeSchema>

export const EventObjectTypeSchema = v.pipe(
  v.picklist(['user', 'target', 'scan', 'finding']),
  v.description('Type of object in the event content.\n'),
  v.metadata({ readOnly: true }),
)

export type EventObjectTypeSchema = v.InferOutput<typeof EventObjectTypeSchema>

export const EventOccurredAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Date time of when the event occurred'),
  v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
)

export type EventOccurredAtSchema = v.InferOutput<typeof EventOccurredAtSchema>

export const WebhookApiVersionSchema = v.pipe(
  v.literal('v1'),
  v.description('API version for the webhook'),
)

export type WebhookApiVersionSchema = v.InferOutput<typeof WebhookApiVersionSchema>

export const WebhookCheckCertSchema = v.pipe(
  v.boolean(),
  v.description('Verify webhook URL HTTPS certificate'),
)

export type WebhookCheckCertSchema = v.InferOutput<typeof WebhookCheckCertSchema>

export const WebhookURLSchema = v.pipe(
  v.string(),
  v.description('URL to post events to (must be https)'),
)

export type WebhookURLSchema = v.InferOutput<typeof WebhookURLSchema>

export const WebhookSchema = v.object({
  api_version: v.optional(WebhookApiVersionSchema),
  changed: v.optional(ChangedSchema),
  changed_by: v.optional(ChangedBySchema),
  check_cert: v.optional(WebhookCheckCertSchema),
  created: v.optional(ChangedSchema),
  created_by: v.optional(ChangedBySchema),
  id: v.optional(IdSchema),
  name: v.optional(NameSchema),
  url: WebhookURLSchema,
})

export type WebhookSchema = v.InferOutput<typeof WebhookSchema>

export const WebhookListSchema = v.array(WebhookSchema)

export type WebhookListSchema = v.InferOutput<typeof WebhookListSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      content: EventContentSchema,
      event_type: EventTypeSchema,
      id: IdSchema,
      object_type: EventObjectTypeSchema,
      ocurred_at: EventOccurredAtSchema,
      webhooks: WebhookListSchema,
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type EventSchema = v.InferOutput<typeof EventSchema>

export const FindingBulkIdsSchema = v.object({
  ids: v.pipe(v.array(v.string()), v.description('Array of finding ids')),
})

export type FindingBulkIdsSchema = v.InferOutput<typeof FindingBulkIdsSchema>

export const FindingBulkRetestSchema = v.intersect([
  FindingBulkIdsSchema,
  v.partial(v.object({ scan_profile: ScanProfileSchema })),
])

export type FindingBulkRetestSchema = v.InferOutput<typeof FindingBulkRetestSchema>

export const FindingUpdateSchema = v.partial(
  v.object({
    assignee: AssigneeSchema,
    changed: ChangedSchema,
    changed_by: ChangedBySchema,
    comment: v.pipe(v.string(), v.description('User comment left on the finding.')),
    cvss_score: FindingCVSSScoreSchema,
    cvss_vector: FindingCVSSVectorSchema,
    definition: DefinitionSchema,
    evidence: v.pipe(
      v.string(),
      v.description('Evidence for the finding.'),
      v.metadata({ readOnly: true }),
    ),
    extra: v.pipe(
      v.string(),
      v.description('Extra data for the finding.'),
      v.metadata({ readOnly: true }),
    ),
    fix: v.pipe(
      v.string(),
      v.description('Fix sugestion for the vulnerability and framework'),
      v.metadata({ readOnly: true }),
    ),
    id: IdSchema,
    insertion_point: FindingInsertionPointSchema,
    labels: v.pipe(v.array(v.string()), v.description('User labels for the finding.')),
    last_found: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date time of the last time the vulnerability was found.'),
      v.metadata({ examples: ['2018-02-19T18:58:50.906015Z'], readOnly: true }),
    ),
    method: MethodSchema,
    parameter: v.pipe(
      v.string(),
      v.description('Vulnerable paramenter.'),
      v.metadata({ readOnly: true }),
    ),
    params: v.pipe(v.string(), v.description('Request parameters'), v.metadata({ readOnly: true })),
    path: v.pipe(v.string(), v.description('Finding path.'), v.metadata({ readOnly: true })),
    reporter: ReporterSchema,
    requests: RequestsSchema,
    scans: v.pipe(
      v.array(v.string()),
      v.description('Scan ids where this finding was present.'),
      v.metadata({ readOnly: true }),
    ),
    severity: FindingSeveritySchema,
    state: FindingStateSchema,
    target: TargetSimpleSchema,
    url: v.pipe(v.string(), v.description('Full finding URL'), v.metadata({ readOnly: true })),
    value: v.pipe(
      v.string(),
      v.description('Value for parameter.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type FindingUpdateSchema = v.InferOutput<typeof FindingUpdateSchema>

export const FindingBulkUpdateSchema = v.intersect([FindingBulkIdsSchema, FindingUpdateSchema])

export type FindingBulkUpdateSchema = v.InferOutput<typeof FindingBulkUpdateSchema>

export const FrameworkSchema = v.partial(
  v.object({
    desc: v.pipe(v.string(), v.description('Framework description')),
    id: IdSchema,
    name: IdSchema,
  }),
)

export type FrameworkSchema = v.InferOutput<typeof FrameworkSchema>

export const IntegrationFieldsSchema = v.partial(
  v.object({
    heroku: v.boolean(),
    jira_cloud: v.boolean(),
    jira_server: v.boolean(),
    slack: v.boolean(),
  }),
)

export type IntegrationFieldsSchema = v.InferOutput<typeof IntegrationFieldsSchema>

export const IntegrationsSchema = v.pipe(
  v.partial(v.object({ available: IntegrationFieldsSchema, installed: IntegrationFieldsSchema })),
  v.description('Available and installed integrations'),
)

export type IntegrationsSchema = v.InferOutput<typeof IntegrationsSchema>

export const AccountPlanIdSchema = v.pipe(
  v.string(),
  v.description('Current plan id'),
  v.metadata({ examples: ['jMXUw-BE_2vd'], readOnly: true }),
)

export type AccountPlanIdSchema = v.InferOutput<typeof AccountPlanIdSchema>

export const InvoiceSchema = v.partial(
  v.object({
    amount_due: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Amount remaining to pay in cents'),
    ),
    amount_paid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Amount already paid in cents'),
    ),
    currency_code: CurrencyCodeSchema,
    discounts: v.array(
      v.partial(
        v.object({
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Discounted amount in cents'),
          ),
          description: v.pipe(v.string(), v.description('Discount description')),
        }),
      ),
    ),
    line_items: v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total amount in cents')),
          description: v.pipe(v.string(), v.description('Charge description')),
          discount_amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Discount amount in cents'),
          ),
          quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Units charged')),
          tax_amount: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax amount in cents')),
          unit_amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Price per unit in cents'),
          ),
        }),
      ),
    ),
    plan: v.pipe(v.string(), v.description('Plan name')),
    plan_id: AccountPlanIdSchema,
    sub_total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Price before taxes in cents'),
    ),
    taxes: v.array(
      v.partial(
        v.object({
          tax_amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Amount of tax in cents'),
          ),
          tax_name: v.pipe(v.string(), v.description('Name of applied tax')),
          tax_rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Tax rate'),
          ),
        }),
      ),
    ),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price after taxes in cents')),
  }),
)

export type InvoiceSchema = v.InferOutput<typeof InvoiceSchema>

export const JiraIssueIdSchema = v.pipe(
  v.string(),
  v.description('Jira issue id connected to this finding'),
)

export type JiraIssueIdSchema = v.InferOutput<typeof JiraIssueIdSchema>

export const JiraSelectiveSyncSchema = v.pipe(
  v.boolean(),
  v.description('Selective sync active for this finding.'),
)

export type JiraSelectiveSyncSchema = v.InferOutput<typeof JiraSelectiveSyncSchema>

export const JiraFindingSchema = v.partial(
  v.object({ issue_id: JiraIssueIdSchema, selective_sync: JiraSelectiveSyncSchema }),
)

export type JiraFindingSchema = v.InferOutput<typeof JiraFindingSchema>

export const JiraIssuePrioritySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Jira issue priority id'),
        v.metadata({ examples: ['3'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Jira issue priority name'),
        v.metadata({ examples: ['Medium'] }),
      ),
    }),
  ),
  v.description('Jira issue priority.'),
)

export type JiraIssuePrioritySchema = v.InferOutput<typeof JiraIssuePrioritySchema>

export const JiraIssueStatusSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Jira issue status id'),
        v.metadata({ examples: ['10003'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Jira issue status name'),
        v.metadata({ examples: ['Backlog'] }),
      ),
    }),
  ),
  v.description('Jira issue status.'),
)

export type JiraIssueStatusSchema = v.InferOutput<typeof JiraIssueStatusSchema>

export const JiraIssueTypeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Jira issue type id'),
        v.metadata({ examples: ['10003'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Jira issue type name'),
        v.metadata({ examples: ['Story'] }),
      ),
    }),
  ),
  v.description('Jira issue type.'),
)

export type JiraIssueTypeSchema = v.InferOutput<typeof JiraIssueTypeSchema>

export const JiraProjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Jira project id'), v.metadata({ examples: ['10001'] })),
      name: v.pipe(
        v.string(),
        v.description('Jira project name'),
        v.metadata({ examples: ['Project'] }),
      ),
    }),
  ),
  v.description('Jira project.'),
)

export type JiraProjectSchema = v.InferOutput<typeof JiraProjectSchema>

export const JiraAllowJiraSchema = v.pipe(
  v.boolean(),
  v.description('Is this target allowed Jira integration.'),
)

export type JiraAllowJiraSchema = v.InferOutput<typeof JiraAllowJiraSchema>

export const JiraAutoSyncSchema = v.pipe(
  v.boolean(),
  v.description('Automatically synchronise all findings to Jira issues.'),
)

export type JiraAutoSyncSchema = v.InferOutput<typeof JiraAutoSyncSchema>

export const JiraIssueTypeIdSchema = v.pipe(
  v.string(),
  v.description('Id of the issue type to be created in Jira.'),
)

export type JiraIssueTypeIdSchema = v.InferOutput<typeof JiraIssueTypeIdSchema>

export const JiraPriorityMappingSchema = v.partial(
  v.object({
    '10': v.pipe(
      v.string(),
      v.description('Id of the Jira priority that low severity findings should be mapped to.'),
    ),
    '20': v.pipe(
      v.string(),
      v.description('Id of the Jira priority that medium severity findings should be mapped to.'),
    ),
    '30': v.pipe(
      v.string(),
      v.description('Id of the Jira status that high severity findings should be mapped to.'),
    ),
  }),
)

export type JiraPriorityMappingSchema = v.InferOutput<typeof JiraPriorityMappingSchema>

export const JiraProjectIdSchema = v.pipe(
  v.string(),
  v.description('Id of the Jira project where issues for this target will be created.'),
)

export type JiraProjectIdSchema = v.InferOutput<typeof JiraProjectIdSchema>

export const JiraStatusMappingSchema = v.partial(
  v.object({
    accepted: v.pipe(
      v.string(),
      v.description('Id of the Jira status that `accepted` findings should be mapped to.'),
    ),
    fixed: v.pipe(
      v.string(),
      v.description('Id of the Jira status that `fixed` findings should be mapped to.'),
    ),
    invalid: v.pipe(
      v.string(),
      v.description('Id of the Jira status that `invalid` findings should be mapped to.'),
    ),
    notfixed: v.pipe(
      v.string(),
      v.description('Id of the Jira status that `notfixed` findings should be mapped to.'),
    ),
  }),
)

export type JiraStatusMappingSchema = v.InferOutput<typeof JiraStatusMappingSchema>

export const JiraScopeSchema = v.partial(
  v.object({
    allow_jira: JiraAllowJiraSchema,
    auto_sync: JiraAutoSyncSchema,
    issue_type_id: JiraIssueTypeIdSchema,
    priority_mapping: JiraPriorityMappingSchema,
    project_id: JiraProjectIdSchema,
    status_mapping: JiraStatusMappingSchema,
  }),
)

export type JiraScopeSchema = v.InferOutput<typeof JiraScopeSchema>

export const KeySchema = v.partial(v.object({ id: IdSchema, key: TokenSchema, name: IdSchema }))

export type KeySchema = v.InferOutput<typeof KeySchema>

export const LabelSchema = v.partial(v.object({ id: IdSchema, name: NameSchema }))

export type LabelSchema = v.InferOutput<typeof LabelSchema>

export const UsernameSchema = v.pipe(v.string(), v.metadata({ examples: ['example@probely.com'] }))

export type UsernameSchema = v.InferOutput<typeof UsernameSchema>

export const LoginSchema = v.object({ password: PasswordSchema, username: UsernameSchema })

export type LoginSchema = v.InferOutput<typeof LoginSchema>

export const ScanDateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Date time of next scan'),
)

export type ScanDateTimeSchema = v.InferOutput<typeof ScanDateTimeSchema>

export const RecurrenceSchema = v.pipe(
  v.picklist(['d', 'w', 'm', 'q', '']),
  v.description(
    "Scan recurrence:\n  * d - daily\n  * w - weekly\n  * m - monthly\n  * q - quarterly\n  * '' - no recurrence\n",
  ),
)

export type RecurrenceSchema = v.InferOutput<typeof RecurrenceSchema>

export const ScheduledSchema = v.partial(
  v.object({
    changed: ChangedSchema,
    changed_by: ChangedBySchema,
    date_time: ScanDateTimeSchema,
    id: v.pipe(
      v.string(),
      v.description('Scheduled object id'),
      v.metadata({ examples: ['QJxMvgPebu0e'] }),
    ),
    recurrence: RecurrenceSchema,
    target: TargetSimpleSchema,
  }),
)

export type ScheduledSchema = v.InferOutput<typeof ScheduledSchema>

export const SlackSchema = v.pipe(
  v.object({
    notify_finding_fixed: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Notify of fixed findings.'),
    ),
    notify_high_findings: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Notify of new high severity findings.'),
    ),
    notify_low_findings: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Notify of new low severity findings.'),
    ),
    notify_medium_findings: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Notify of new medium severity findings.'),
    ),
    notify_scan_completed: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Notify of completed scans.'),
    ),
    notify_scan_started: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Notify of started scans.'),
    ),
    webhook_url: v.pipe(
      v.optional(v.string(), ''),
      v.description('Slack notification webhook url.'),
    ),
  }),
  v.description('Options for slack notifications'),
)

export type SlackSchema = v.InferOutput<typeof SlackSchema>

export const CouponsSchema = v.pipe(
  v.array(v.string()),
  v.description('Coupon ids'),
  v.metadata({ writeOnly: true }),
)

export type CouponsSchema = v.InferOutput<typeof CouponsSchema>

export const TargetIdsSchema = v.array(IdSchema)

export type TargetIdsSchema = v.InferOutput<typeof TargetIdsSchema>

export const SubscriptionSchema = v.partial(
  v.object({
    coupon_ids: CouponsSchema,
    plan_id: AccountPlanIdSchema,
    target_ids: TargetIdsSchema,
  }),
)

export type SubscriptionSchema = v.InferOutput<typeof SubscriptionSchema>

export const VulnerabilityDefinitionSchema = v.pipe(
  v.partial(v.object({ changed: ChangedSchema, desc: DescSchema, id: IdSchema, name: NameSchema })),
  v.metadata({ readOnly: true }),
)

export type VulnerabilityDefinitionSchema = v.InferOutput<typeof VulnerabilityDefinitionSchema>

export const EmailTokenSchema = v.pipe(
  v.string(),
  v.description('Reset token received in the user email'),
  v.metadata({
    examples: ['KJUUCY2VIVEHO5KJGVHQ====-PJZXGNKSGNQVSODFPJGQ====-GYZDKOI=-8065bfbf8a0192774f3f/'],
  }),
)

export type EmailTokenSchema = v.InferOutput<typeof EmailTokenSchema>

export const PaginationCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Number of objects in the response.'),
  v.metadata({ examples: [6] }),
)

export type PaginationCountSchema = v.InferOutput<typeof PaginationCountSchema>

export const PaginationLengthSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.integer()), 10),
  v.description('Number of objects per page.'),
  v.metadata({ examples: [10] }),
)

export type PaginationLengthSchema = v.InferOutput<typeof PaginationLengthSchema>

export const PaginationPageSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.integer()), 1),
  v.description('Current page.'),
  v.metadata({ examples: [1] }),
)

export type PaginationPageSchema = v.InferOutput<typeof PaginationPageSchema>

export const PaginationPageTotalSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Number of pages.'),
  v.metadata({ examples: [1] }),
)

export type PaginationPageTotalSchema = v.InferOutput<typeof PaginationPageTotalSchema>

export const TokenBodySchema = v.pipe(
  v.string(),
  v.description('Authentication token'),
  v.metadata({
    examples: [
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
    ],
  }),
)

export type TokenBodySchema = v.InferOutput<typeof TokenBodySchema>

export const TtlSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Token time to live in seconds'),
  v.metadata({ examples: [31536000] }),
)

export type TtlSchema = v.InferOutput<typeof TtlSchema>

export const VerificationTypeSchema = v.pipe(
  v.picklist(['dns', 'file']),
  v.description(
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  ),
)

export type VerificationTypeSchema = v.InferOutput<typeof VerificationTypeSchema>

import * as z from 'zod'

export const IdSchema = z
  .string()
  .meta({ description: 'Object id.', examples: ['jMXUw-BE_2vd'], readOnly: true })

export type IdSchema = z.infer<typeof IdSchema>

export const TokenSchema = z
  .string()
  .meta({
    description: 'Authentication token',
    examples: [
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
    ],
    readOnly: true,
  })

export type TokenSchema = z.infer<typeof TokenSchema>

export const NameSchema = z
  .string()
  .default('')
  .meta({ description: 'Custom name for the resource', examples: ['Object name'] })

export type NameSchema = z.infer<typeof NameSchema>

export const APIKeySchema = z
  .object({
    id: IdSchema.exactOptional(),
    key: TokenSchema.exactOptional(),
    name: NameSchema.exactOptional(),
  })
  .meta({ description: 'API Key object' })

export type APIKeySchema = z.infer<typeof APIKeySchema>

export const AccountAutoCollectionSchema = z
  .enum(['on', 'off'])
  .meta({
    description: 'Collection for the next billing period is autommatic/manual',
    examples: ['on'],
    readOnly: true,
  })

export type AccountAutoCollectionSchema = z.infer<typeof AccountAutoCollectionSchema>

export const AccountBalanceSchema = z
  .int()
  .meta({ description: 'Account balance in cents', examples: [0] })

export type AccountBalanceSchema = z.infer<typeof AccountBalanceSchema>

export const CurrencyCodeSchema = z
  .string()
  .meta({ description: '3 letter currency code', examples: ['EUR'] })

export type CurrencyCodeSchema = z.infer<typeof CurrencyCodeSchema>

export const FreeTargetQuantitySchema = z
  .int()
  .meta({ description: 'Number of free targets', examples: [3] })

export type FreeTargetQuantitySchema = z.infer<typeof FreeTargetQuantitySchema>

export const HasUsedTrialSchema = z
  .boolean()
  .meta({ description: "Has account used up it's trial", examples: [true] })

export type HasUsedTrialSchema = z.infer<typeof HasUsedTrialSchema>

export const AccountNextBillingAtSchema = z.iso
  .date()
  .meta({
    description: 'Date of next billing',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type AccountNextBillingAtSchema = z.infer<typeof AccountNextBillingAtSchema>

export const PlanAllowedScanProfilesSchema = z
  .array(z.string().meta({ examples: ['normal'] }))
  .meta({ description: 'List of scan profiles allowed by the plan' })

export type PlanAllowedScanProfilesSchema = z.infer<typeof PlanAllowedScanProfilesSchema>

export const PlanChargeModelSchema = z
  .enum(['per_unit', 'flat_fee'])
  .meta({
    description:
      '* per_unit - each target is paid independently\n* flat_fee - targets are paid as a pool\n',
    examples: ['per_unit'],
    readOnly: true,
  })

export type PlanChargeModelSchema = z.infer<typeof PlanChargeModelSchema>

export const DescSchema = z
  .string()
  .default('')
  .meta({ description: 'Custom description for the resource', examples: ['Object description'] })

export type DescSchema = z.infer<typeof DescSchema>

export const PlanIsTrialSchema = z
  .boolean()
  .meta({ description: 'Is this a trial plan', examples: [false] })

export type PlanIsTrialSchema = z.infer<typeof PlanIsTrialSchema>

export const BillingPeriodSchema = z
  .string()
  .meta({ description: 'Number of of period unit between charges', examples: [1] })

export type BillingPeriodSchema = z.infer<typeof BillingPeriodSchema>

export const BillingPeriodUnitSchema = z
  .enum(['month', 'year'])
  .meta({ description: 'Unit of billing period' })

export type BillingPeriodUnitSchema = z.infer<typeof BillingPeriodUnitSchema>

export const PriceSchema = z.int().meta({ description: 'Price in cents', examples: [5000] })

export type PriceSchema = z.infer<typeof PriceSchema>

export const PlanSchema = z.object({
  allowed_scan_profiles: PlanAllowedScanProfilesSchema.exactOptional(),
  charge_model: PlanChargeModelSchema.exactOptional(),
  currency_code: CurrencyCodeSchema.exactOptional(),
  description: DescSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  is_trial: PlanIsTrialSchema.exactOptional(),
  name: NameSchema.exactOptional(),
  period: BillingPeriodSchema.exactOptional(),
  period_unit: BillingPeriodUnitSchema.exactOptional(),
  price: PriceSchema.exactOptional(),
})

export type PlanSchema = z.infer<typeof PlanSchema>

export const PlanTargetQuantitySchema = z
  .int()
  .meta({ description: 'Number of subscribed targets', examples: [3] })

export type PlanTargetQuantitySchema = z.infer<typeof PlanTargetQuantitySchema>

export const PoolSizeSchema = z
  .int()
  .meta({ description: 'Maximum number of subscribed target for pool plans', examples: [5] })

export type PoolSizeSchema = z.infer<typeof PoolSizeSchema>

export const AccountStatusSchema = z
  .enum(['active', 'trial_ended', 'canceled'])
  .meta({
    description:
      '* active - active subscription, either trial or paying\n* trial_ended - trial ended and subscription was discontinued\n* canceled - subscription canceled\n',
    examples: ['active'],
    readOnly: true,
  })

export type AccountStatusSchema = z.infer<typeof AccountStatusSchema>

export const TrialEndSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Trial termination date', examples: ['2018-01-31T16:32:52.226652Z'] })

export type TrialEndSchema = z.infer<typeof TrialEndSchema>

export const AccountSchema = z.object({
  auto_collection: AccountAutoCollectionSchema.exactOptional(),
  balance: AccountBalanceSchema.exactOptional(),
  balance_currency_code: CurrencyCodeSchema.exactOptional(),
  free_target_quantity: FreeTargetQuantitySchema.exactOptional(),
  has_used_trial: HasUsedTrialSchema.exactOptional(),
  heroku: z.boolean().meta({ description: 'Heroku accounts (for future use)' }).exactOptional(),
  next_billing_at: AccountNextBillingAtSchema.exactOptional(),
  plan: PlanSchema.exactOptional(),
  plan_target_quantity: PlanTargetQuantitySchema.exactOptional(),
  pool_size: PoolSizeSchema.exactOptional(),
  status: AccountStatusSchema.exactOptional(),
  trialEnd: TrialEndSchema.exactOptional(),
})

export type AccountSchema = z.infer<typeof AccountSchema>

export const ActionSchema = z.object({
  action: z
    .union([z.literal(null), z.literal('trial'), z.literal('plan'), z.literal('subscribe')])
    .meta({
      description:
        'Action to enable targets:\n* null - no action required\n* trial - start a trial\n* plan - select a plan to subscribe\n* subscribe - add target to subscribed plan\n',
    })
    .exactOptional(),
})

export type ActionSchema = z.infer<typeof ActionSchema>

export const ActionsSchema = z.array(
  z.object({
    action: z
      .enum(['edit', 'delete', 'trial', 'plan', 'subscribe', 'unsubscribe', 'archive', 'activate'])
      .meta({
        description:
          'Actions are:\n* edit - edit target\n* delete - delete target\n* trial - start a trial with this target\n* plan - select a subscipition plan with this target\n* subscribe - add target to subscribed plan\n* unsubscribe - remove target from subscription\n* archive - archive target\n* activate - unarchive target\n',
      })
      .exactOptional(),
    label: z.string().meta({ description: 'Label or the action' }).exactOptional(),
  }),
)

export type ActionsSchema = z.infer<typeof ActionsSchema>

export const ChangedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Date time of the last change',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type ChangedSchema = z.infer<typeof ChangedSchema>

export const UserEmailSchema = z
  .string()
  .meta({
    description:
      "User's email (changing this resets the user's password and revokes existing tokens)",
    examples: ['example@probely.com'],
  })

export type UserEmailSchema = z.infer<typeof UserEmailSchema>

export const UserIdSchema = z
  .string()
  .meta({ description: "User's id", examples: ['jMXUw-BE_2vd'] })

export type UserIdSchema = z.infer<typeof UserIdSchema>

export const UserNameSchema = z
  .string()
  .meta({ description: "User's name", examples: ['Henrique Cimento'] })

export type UserNameSchema = z.infer<typeof UserNameSchema>

export const ChangedBySchema = z
  .object({
    email: UserEmailSchema.exactOptional(),
    id: UserIdSchema.exactOptional(),
    name: UserNameSchema.exactOptional(),
  })
  .meta({ description: 'User that last modified the object', readOnly: true })

export type ChangedBySchema = z.infer<typeof ChangedBySchema>

export const ActivitySchema = z.object({
  change: z
    .union([z.literal('created'), z.literal('comment'), z.literal('found'), z.literal('changed')])
    .meta({
      description:
        'Type of change:\n  * created - First time the issue is found\n  * comment - User left a comment in the timeline\n  * found - Found again in a later scan\n  * changed - One of the parameters of the finding was changed\n   (e.g. severity)\n',
    })
    .exactOptional(),
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  field: z.string().meta({ description: 'Field that was changed' }).exactOptional(),
  old_value: z.string().meta({ description: 'Previous value' }).exactOptional(),
  value: z.string().meta({ description: 'New value' }).exactOptional(),
})

export type ActivitySchema = z.infer<typeof ActivitySchema>

export const CookiesSchema = z
  .array(
    z.object({
      name: z
        .string()
        .meta({ description: 'Cookie name.', examples: ['cookie_1'] })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'Cookie value.', examples: ['cookie_value'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Custom cookies name/value pairs' })

export type CookiesSchema = z.infer<typeof CookiesSchema>

export const HeadersSchema = z
  .array(
    z.object({
      name: z
        .string()
        .meta({ description: 'Header name.', examples: ['X-Custom-Header'] })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'Header value.', examples: ['XXXXX'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Custom headers name value pairs' })

export type HeadersSchema = z.infer<typeof HeadersSchema>

export const HostSchema = z.string().meta({ description: 'Fully qualified hostname' })

export type HostSchema = z.infer<typeof HostSchema>

export const IncludeSchema = z.boolean().meta({ description: 'Use this asset in scans.' })

export type IncludeSchema = z.infer<typeof IncludeSchema>

export const FrameworkNamesSchema = z
  .string()
  .meta({ description: 'Framework/Software name.', examples: ['nginx'] })

export type FrameworkNamesSchema = z.infer<typeof FrameworkNamesSchema>

export const StackSchema = z
  .array(FrameworkNamesSchema)
  .meta({ description: 'List of frameworks detected on this resource', readOnly: true })

export type StackSchema = z.infer<typeof StackSchema>

export const VerificationDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Verification date time',
    examples: ['2018-01-31T16:32:52.226652Z'],
    readOnly: true,
  })

export type VerificationDateSchema = z.infer<typeof VerificationDateSchema>

export const VerificationLastErrorSchema = z
  .string()
  .meta({ description: 'Reason for last verification failure.', readOnly: true })

export type VerificationLastErrorSchema = z.infer<typeof VerificationLastErrorSchema>

export const VerificationMethodSchema = z
  .enum(['dns', 'file'])
  .meta({
    description:
      'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
    readOnly: true,
  })

export type VerificationMethodSchema = z.infer<typeof VerificationMethodSchema>

export const VerificationTokenSchema = z
  .string()
  .meta({
    description: 'Token used to verify',
    examples: ['a38351cb-ede8-4dc8-9366-80d3a7042d9a'],
    readOnly: true,
  })

export type VerificationTokenSchema = z.infer<typeof VerificationTokenSchema>

export const VerifiedSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Has resource ownership been verified', readOnly: true })

export type VerifiedSchema = z.infer<typeof VerifiedSchema>

export const AssetSchema = z
  .object({
    changed: ChangedSchema.exactOptional(),
    changed_by: ChangedBySchema.exactOptional(),
    cookies: CookiesSchema.exactOptional(),
    desc: DescSchema.exactOptional(),
    headers: HeadersSchema.exactOptional(),
    host: HostSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    include: IncludeSchema.exactOptional(),
    name: NameSchema.exactOptional(),
    stack: StackSchema.exactOptional(),
    verification_date: VerificationDateSchema.exactOptional(),
    verification_last_error: VerificationLastErrorSchema.exactOptional(),
    verification_method: VerificationMethodSchema.exactOptional(),
    verification_token: VerificationTokenSchema.exactOptional(),
    verified: VerifiedSchema.exactOptional(),
  })
  .meta({ description: 'Secondary domain of a target' })

export type AssetSchema = z.infer<typeof AssetSchema>

export const AssigneeSchema = z
  .object({
    email: UserEmailSchema.exactOptional(),
    id: UserIdSchema.exactOptional(),
    name: UserNameSchema.exactOptional(),
  })
  .meta({ description: 'Assigned user' })

export type AssigneeSchema = z.infer<typeof AssigneeSchema>

export const PasswordSchema = z.string().meta({ examples: ['dolphins'] })

export type PasswordSchema = z.infer<typeof PasswordSchema>

export const BasicAuthUsernameSchema = z
  .string()
  .meta({ description: 'Username', examples: ['probely'] })

export type BasicAuthUsernameSchema = z.infer<typeof BasicAuthUsernameSchema>

export const BasicAuthSchema = z
  .object({
    password: PasswordSchema.exactOptional(),
    username: BasicAuthUsernameSchema.exactOptional(),
  })
  .meta({ description: 'Basic authentication credentials' })

export type BasicAuthSchema = z.infer<typeof BasicAuthSchema>

export const AddressSchema = z.string().meta({ description: 'Address' })

export type AddressSchema = z.infer<typeof AddressSchema>

export const CitySchema = z.string().meta({ description: 'City', examples: ['Munich'] })

export type CitySchema = z.infer<typeof CitySchema>

export const CountrySchema = z
  .string()
  .meta({ description: 'ISO 3166 alpha-2 country code', examples: ['DE'] })

export type CountrySchema = z.infer<typeof CountrySchema>

export const EmailSchema = z.string().meta({ description: 'Contact email' })

export type EmailSchema = z.infer<typeof EmailSchema>

export const FirstNameSchema = z.string().meta({ description: 'First name' })

export type FirstNameSchema = z.infer<typeof FirstNameSchema>

export const LastNameSchema = z.string().meta({ description: 'Last name' })

export type LastNameSchema = z.infer<typeof LastNameSchema>

export const RegistrationNumberSchema = z
  .string()
  .meta({ description: 'Company registration number' })

export type RegistrationNumberSchema = z.infer<typeof RegistrationNumberSchema>

export const VatSchema = z.string().meta({ description: 'Company VAT registration number' })

export type VatSchema = z.infer<typeof VatSchema>

export const ZipCodeSchema = z.string().meta({ description: 'Address ZIP code' })

export type ZipCodeSchema = z.infer<typeof ZipCodeSchema>

export const BillingSchema = z.object({
  address: AddressSchema,
  city: CitySchema,
  country: CountrySchema,
  email: EmailSchema,
  first_name: FirstNameSchema,
  last_name: LastNameSchema,
  other: z.string().meta({ description: 'Extra data' }).exactOptional(),
  reg_number: RegistrationNumberSchema.exactOptional(),
  vat_number: VatSchema,
  zip: ZipCodeSchema,
})

export type BillingSchema = z.infer<typeof BillingSchema>

export const CreatedBySchema = z
  .object({
    email: UserEmailSchema.exactOptional(),
    id: UserIdSchema.exactOptional(),
    name: UserNameSchema.exactOptional(),
  })
  .meta({ description: 'User that created the object', readOnly: true })

export type CreatedBySchema = z.infer<typeof CreatedBySchema>

export const DefinitionSchema = z
  .object({
    desc: z.string().meta({ description: 'Vulnerability definition description.' }).exactOptional(),
    id: z.string().meta({ description: 'Vulnerability definition id.' }).exactOptional(),
    name: z.string().meta({ description: 'Vulnerability definition name.' }).exactOptional(),
  })
  .meta({ readOnly: true })

export type DefinitionSchema = z.infer<typeof DefinitionSchema>

export const UserIsActiveSchema = z
  .boolean()
  .meta({ description: 'Deleted users are marked as not active' })

export type UserIsActiveSchema = z.infer<typeof UserIsActiveSchema>

export const UserIsAdminSchema = z.boolean().meta({ description: 'Account admin', readOnly: true })

export type UserIsAdminSchema = z.infer<typeof UserIsAdminSchema>

export const UserIsBillingAdminSchema = z
  .boolean()
  .meta({ description: 'Billing contact for the account' })

export type UserIsBillingAdminSchema = z.infer<typeof UserIsBillingAdminSchema>

export const UserTitleSchema = z.enum([
  'ceo',
  'cto',
  'cso',
  'seceng',
  'dev',
  'devop',
  'manager',
  'other',
])

export type UserTitleSchema = z.infer<typeof UserTitleSchema>

export const UserSchema = z.object({
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  email: UserEmailSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  is_active: UserIsActiveSchema.exactOptional(),
  is_admin: UserIsAdminSchema.exactOptional(),
  is_billing_admin: UserIsBillingAdminSchema.exactOptional(),
  name: UserNameSchema.exactOptional(),
  title: UserTitleSchema.exactOptional(),
})

export type UserSchema = z.infer<typeof UserSchema>

export const ScanProfileSchema = z
  .enum(['safe', 'normal', 'full', 'lightning'])
  .default('normal')
  .meta({
    description:
      "* lightning - fast simple scan\n* normal - default profile\n* full - does everything the default profile does and adds boolean based\nSQL injection tests\n* safe - doesn't use any content changing methods (no POST, DELETE, etc)\nand tries fewer payloads for SQL injection tests\n",
    examples: ['normal'],
  })

export type ScanProfileSchema = z.infer<typeof ScanProfileSchema>

export const ConnectedTargetSchema = z
  .string()
  .meta({ description: 'Id of the connected target in a multi-environment targets.\n' })

export type ConnectedTargetSchema = z.infer<typeof ConnectedTargetSchema>

export const EnabledSchema = z
  .boolean()
  .meta({
    description:
      "Certain operations (e.g. changing a target's `type`) may require going through billing. Until the change is reverted or the billing is settled.\n",
    readOnly: true,
  })

export type EnabledSchema = z.infer<typeof EnabledSchema>

export const EnvironmentSchema = z
  .enum(['testing', 'production'])
  .default('testing')
  .meta({
    description: 'Multi-environment targets can identify environments using this property.\n',
  })

export type EnvironmentSchema = z.infer<typeof EnvironmentSchema>

export const ReportTypeSchema = z
  .enum(['default', 'owasp', 'pci'])
  .meta({
    description:
      '* default - default report, no extra information added\n* owasp - adds table on OWASP Top 10 most critical web application risks\n* pci - adds table on PCI requirements\n',
  })

export type ReportTypeSchema = z.infer<typeof ReportTypeSchema>

export const FormLoginSchema = z
  .array(
    z.object({
      name: z
        .string()
        .meta({ description: 'Field name/id', examples: ['username'] })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'Field input', examples: ['probely'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Form login field name, field input pairs' })

export type FormLoginSchema = z.infer<typeof FormLoginSchema>

export const FormLoginCheckPatternSchema = z
  .string()
  .default('')
  .meta({ description: 'Pattern to check successful authentication (not used)' })

export type FormLoginCheckPatternSchema = z.infer<typeof FormLoginCheckPatternSchema>

export const FormLoginUrlSchema = z
  .string()
  .default('')
  .meta({ description: 'URL for the form login', examples: ['https://app.probely.com/'] })

export type FormLoginUrlSchema = z.infer<typeof FormLoginUrlSchema>

export const HasBasicAuthSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Use basic authentication in scan', examples: [true] })

export type HasBasicAuthSchema = z.infer<typeof HasBasicAuthSchema>

export const HasFormLoginSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Does the resource use form login', examples: [true] })

export type HasFormLoginSchema = z.infer<typeof HasFormLoginSchema>

export const SiteHostSchema = z
  .string()
  .default('')
  .meta({ description: 'Site host', examples: ['app.probely.com'], readOnly: true })

export type SiteHostSchema = z.infer<typeof SiteHostSchema>

export const SiteUrlSchema = z
  .url()
  .default('')
  .meta({
    description:
      'Site URL, it should include the path if the site is not located at the root. This URL can only be set once.\n',
    examples: ['https://app.probely.com'],
  })

export type SiteUrlSchema = z.infer<typeof SiteUrlSchema>

export const WhitelistSchema = z.array(
  z
    .string()
    .meta({
      description: 'Paths that the spider should visit that are not directly accessible\n',
      examples: ['/private/path/'],
    }),
)

export type WhitelistSchema = z.infer<typeof WhitelistSchema>

export const SiteSchema = z
  .object({
    basic_auth: BasicAuthSchema.exactOptional(),
    changed: ChangedSchema.exactOptional(),
    changed_by: ChangedBySchema.exactOptional(),
    cookies: CookiesSchema.exactOptional(),
    desc: DescSchema.exactOptional(),
    form_login: FormLoginSchema.exactOptional(),
    form_login_check_pattern: FormLoginCheckPatternSchema.exactOptional(),
    form_login_url: FormLoginUrlSchema.exactOptional(),
    has_basic_auth: HasBasicAuthSchema.exactOptional(),
    has_form_login: HasFormLoginSchema.exactOptional(),
    headers: HeadersSchema.exactOptional(),
    host: SiteHostSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    name: NameSchema.exactOptional(),
    stack: StackSchema.exactOptional(),
    url: SiteUrlSchema.exactOptional(),
    verification_date: VerificationDateSchema.exactOptional(),
    verification_last_error: VerificationLastErrorSchema.exactOptional(),
    verification_method: VerificationMethodSchema.exactOptional(),
    verification_token: VerificationTokenSchema.exactOptional(),
    verified: VerifiedSchema.exactOptional(),
    whitelist: WhitelistSchema.exactOptional(),
  })
  .meta({ description: 'Main resource associated with a target' })

export type SiteSchema = z.infer<typeof SiteSchema>

export const TargetTypeSchema = z
  .enum(['free', 'single', 'multi'])
  .default('single')
  .meta({
    description:
      'The type of a target determines what the limitations imposed on a\ntarget.\n* free - Every account is allowed to have 5 free targets, these targets\ndo not need to be verified but can only perform lightning\nscans.\n* single - Single environment targets need to be verified but are\nallowed to run any type of scan allowed by the plan.\n* multi - Multi environment targets are used when you want\nto scan the same application in different environments.\n',
  })

export type TargetTypeSchema = z.infer<typeof TargetTypeSchema>

export const TargetSchema = z.object({
  allowed_scan_profiles: z
    .array(
      z.object({
        id: ScanProfileSchema.exactOptional(),
        name: z.string().meta({ description: 'Name of the scan profile.' }).exactOptional(),
      }),
    )
    .meta({ description: 'Valid scan profiles for the target.', readOnly: true })
    .exactOptional(),
  assets: z
    .array(AssetSchema)
    .meta({ description: 'Secondary domains that should be scanned', readOnly: true })
    .exactOptional(),
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  connected_target: ConnectedTargetSchema.exactOptional(),
  enabled: EnabledSchema.exactOptional(),
  environment: EnvironmentSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  labels: z
    .array(z.string())
    .meta({
      description:
        'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
    })
    .exactOptional(),
  name: NameSchema.exactOptional(),
  report_type: ReportTypeSchema.exactOptional(),
  scan_profile: ScanProfileSchema.exactOptional(),
  site: SiteSchema.exactOptional(),
  type: TargetTypeSchema.exactOptional(),
})

export type TargetSchema = z.infer<typeof TargetSchema>

export const ScanCompletedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Date time of scan completion',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type ScanCompletedSchema = z.infer<typeof ScanCompletedSchema>

export const CreatedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Date time of creation',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type CreatedSchema = z.infer<typeof CreatedSchema>

export const ScanStartedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Date time of scan start',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type ScanStartedSchema = z.infer<typeof ScanStartedSchema>

export const ScanStatusSchema = z
  .enum([
    'queued',
    'started',
    'under_review',
    'completed',
    'completed_with_errors',
    'failed',
    'canceled',
    'canceling',
  ])
  .meta({
    description:
      'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
  })

export type ScanStatusSchema = z.infer<typeof ScanStatusSchema>

export const TargetSimpleSchema = z
  .object({
    desc: DescSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    name: NameSchema.exactOptional(),
    stack: StackSchema.exactOptional(),
    url: z.string().meta({ description: "Target's site URL" }).exactOptional(),
  })
  .meta({ readOnly: true })

export type TargetSimpleSchema = z.infer<typeof TargetSimpleSchema>

export const ScanSchema = z.object({
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  completed: ScanCompletedSchema.exactOptional(),
  crawler: z
    .object({
      error: z
        .array(z.string())
        .meta({ description: 'List of possible errors from the crawler' })
        .exactOptional(),
      state: z
        .enum(['started', 'ended'])
        .meta({ description: 'The current state of the crawler' })
        .exactOptional(),
      status: z
        .object({
          '0': z.int().meta({ description: 'Number of crawled URLs' }).exactOptional(),
          '1': z.int().meta({ description: 'Total number of URLs in the queue' }).exactOptional(),
        })
        .meta({ description: 'The number of crawled URLs and total number of URLs in the queue' })
        .exactOptional(),
      warning: z
        .array(z.string())
        .meta({ description: 'List of possible warnings from the crawler' })
        .exactOptional(),
    })
    .meta({ description: 'Information on the status of the crawling step of the scanning process' })
    .exactOptional(),
  created: CreatedSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  fingerprinter: z
    .object({
      count: z
        .int()
        .meta({ description: 'The number of detected frameworks/software on the target' })
        .exactOptional(),
      error: z
        .array(z.string())
        .meta({ description: 'List of possible errors from the fingerprinter' })
        .exactOptional(),
      state: z
        .enum(['started', 'ended'])
        .meta({ description: 'The current state of the fingerprinter' })
        .exactOptional(),
      warning: z
        .array(z.string())
        .meta({ description: 'List of possible warnings from the fingerprinter' })
        .exactOptional(),
    })
    .meta({ description: 'Information on the status of the crawling step of the scanning process' })
    .exactOptional(),
  highs: z
    .int()
    .meta({ description: 'Number of high severity findings in this scan' })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  lows: z
    .int()
    .meta({ description: 'Number of low severity findings in this scan' })
    .exactOptional(),
  mediums: z
    .int()
    .meta({ description: 'Number of medium severity findings in this scan' })
    .exactOptional(),
  scan_profile: ScanProfileSchema.exactOptional(),
  scanner: z
    .object({
      error: z
        .array(z.string())
        .meta({ description: 'List of possible errors from the scanner' })
        .exactOptional(),
      state: z
        .enum(['started', 'ended'])
        .meta({ description: 'The current state of the scanner' })
        .exactOptional(),
      status: z
        .object({
          '0': z.int().meta({ description: 'Number of completed tasks' }).exactOptional(),
          '1': z.int().meta({ description: 'Total number of tasks in the queue' }).exactOptional(),
        })
        .meta({
          description:
            'The number of scanner tasks completed and total number of tasks in the queue',
        })
        .exactOptional(),
      warning: z
        .array(z.string())
        .meta({ description: 'List of possible warnings from the scanner' })
        .exactOptional(),
    })
    .meta({
      description:
        'Information on the status of the search for vulnerabilities of the scanning process',
    })
    .exactOptional(),
  started: ScanStartedSchema.exactOptional(),
  status: ScanStatusSchema.exactOptional(),
  target: TargetSimpleSchema.exactOptional(),
})

export type ScanSchema = z.infer<typeof ScanSchema>

export const FindingCVSSScoreSchema = z
  .float32()
  .meta({ description: 'CVSS score', examples: [6.5], readOnly: true })

export type FindingCVSSScoreSchema = z.infer<typeof FindingCVSSScoreSchema>

export const FindingCVSSVectorSchema = z
  .string()
  .meta({
    description: 'CVSS vector',
    examples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N'],
    readOnly: true,
  })

export type FindingCVSSVectorSchema = z.infer<typeof FindingCVSSVectorSchema>

export const FindingInsertionPointSchema = z
  .enum(['cookie', 'header', 'parameter', 'arbitrary_url_param_name', 'url_path_folder', ''])
  .meta({
    description:
      'An insertion point is the place in the HTTP request where the\nmalicious payload is injected to exploit the vulnerability.\n  * cookie - Payload injected into the value of an HTTP cookie\n  * header - Payload injected into the header of an HTTP request\n  * parameter - Payload injected into the value of a query string\n  parameter\n  * arbitrary_url_param - Payload injected into the value of an\n  arbitrarily added query string parameter\n  * url_filename - Payload injected into the URL filename part\n  * url_folder - Payload injected into the URL folder part\n  * multipart_parameter - Payload is inserted into the value of a\n  parameter attribute within a multi-part message body (such as\n  the name of an uploaded file).\n  * <empty> - No payload to inject.\n',
    readOnly: true,
  })

export type FindingInsertionPointSchema = z.infer<typeof FindingInsertionPointSchema>

export const MethodSchema = z
  .enum(['GET', 'OPTIONS', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'])
  .meta({ description: 'HTTP method', readOnly: true })

export type MethodSchema = z.infer<typeof MethodSchema>

export const ReporterSchema = z
  .object({
    email: UserEmailSchema.exactOptional(),
    id: UserIdSchema.exactOptional(),
    name: UserNameSchema.exactOptional(),
  })
  .meta({ description: 'Reporting user', readOnly: true })

export type ReporterSchema = z.infer<typeof ReporterSchema>

export const RequestsSchema = z
  .array(z.object({ request: z.string().exactOptional(), response: z.string().exactOptional() }))
  .meta({ description: 'Request response pairs that produced the finding', readOnly: true })

export type RequestsSchema = z.infer<typeof RequestsSchema>

export const FindingSeveritySchema = z
  .union([z.literal(10), z.literal(20), z.literal(30)])
  .meta({
    description:
      'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
  })

export type FindingSeveritySchema = z.infer<typeof FindingSeveritySchema>

export const FindingStateSchema = z
  .enum(['notfixed', 'invalid', 'accepted', 'fixed'])
  .meta({
    description:
      'Finding state:\n  * notfixed - Issue can still be exploited\n  * invalid - Issue determined to be a false positive\n  * accepted - Issue will not be solved and the risk was accepted\n  * fixed - No problem here anymore\n',
  })

export type FindingStateSchema = z.infer<typeof FindingStateSchema>

export const FindingSchema = z.object({
  assignee: AssigneeSchema.exactOptional(),
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  comment: z.string().meta({ description: 'User comment left on the finding.' }).exactOptional(),
  cvss_score: FindingCVSSScoreSchema.exactOptional(),
  cvss_vector: FindingCVSSVectorSchema.exactOptional(),
  definition: DefinitionSchema.exactOptional(),
  evidence: z
    .string()
    .meta({ description: 'Evidence for the finding.', readOnly: true })
    .exactOptional(),
  extra: z
    .string()
    .meta({ description: 'Extra data for the finding.', readOnly: true })
    .exactOptional(),
  fix: z
    .string()
    .meta({ description: 'Fix sugestion for the vulnerability and framework', readOnly: true })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  insertion_point: FindingInsertionPointSchema.exactOptional(),
  labels: z.array(z.string()).meta({ description: 'User labels for the finding.' }).exactOptional(),
  last_found: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date time of the last time the vulnerability was found.',
      examples: ['2018-02-19T18:58:50.906015Z'],
      readOnly: true,
    })
    .exactOptional(),
  method: MethodSchema.exactOptional(),
  parameter: z
    .string()
    .meta({ description: 'Vulnerable paramenter.', readOnly: true })
    .exactOptional(),
  params: z.string().meta({ description: 'Request parameters', readOnly: true }).exactOptional(),
  path: z.string().meta({ description: 'Finding path.', readOnly: true }).exactOptional(),
  reporter: ReporterSchema.exactOptional(),
  requests: RequestsSchema.exactOptional(),
  scans: z
    .array(z.string())
    .meta({ description: 'Scan ids where this finding was present.', readOnly: true })
    .exactOptional(),
  severity: FindingSeveritySchema.exactOptional(),
  state: FindingStateSchema.exactOptional(),
  target: TargetSimpleSchema.exactOptional(),
  url: z.string().meta({ description: 'Full finding URL', readOnly: true }).exactOptional(),
  value: z.string().meta({ description: 'Value for parameter.', readOnly: true }).exactOptional(),
})

export type FindingSchema = z.infer<typeof FindingSchema>

export const EventContentSchema = z
  .xor([UserSchema, TargetSchema, ScanSchema, FindingSchema])
  .meta({ description: 'Event object.', readOnly: true })

export type EventContentSchema = z.infer<typeof EventContentSchema>

export const EventTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Event type:\n- `user_created` new user added to account\n- `user_deleted` user deleted from account\n- `target_created` new target added to account\n- `target_deleted` target deleted from account\n- `target_verified` target ownership verified\n- `target_verification_failed` target ownership verification failed\n- `scan_started` scan started on target\n- `scan_canceled` scan on target canceled\n- `scan_completed` scan finished with successfuly\n- `scan_failed` scan finished unsuccessfuly\n- `finding_detected` new finding detected (not found before)\n- `finding_fixed` finding was fixed\n',
    examples: ['scan_started'],
    readOnly: true,
  })

export type EventTypeSchema = z.infer<typeof EventTypeSchema>

export const EventObjectTypeSchema = z
  .enum(['user', 'target', 'scan', 'finding'])
  .meta({ description: 'Type of object in the event content.\n', readOnly: true })

export type EventObjectTypeSchema = z.infer<typeof EventObjectTypeSchema>

export const EventOccurredAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Date time of when the event occurred',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type EventOccurredAtSchema = z.infer<typeof EventOccurredAtSchema>

export const WebhookApiVersionSchema = z
  .literal('v1')
  .meta({ description: 'API version for the webhook' })

export type WebhookApiVersionSchema = z.infer<typeof WebhookApiVersionSchema>

export const WebhookCheckCertSchema = z
  .boolean()
  .meta({ description: 'Verify webhook URL HTTPS certificate' })

export type WebhookCheckCertSchema = z.infer<typeof WebhookCheckCertSchema>

export const WebhookURLSchema = z
  .string()
  .meta({ description: 'URL to post events to (must be https)' })

export type WebhookURLSchema = z.infer<typeof WebhookURLSchema>

export const WebhookSchema = z.object({
  api_version: WebhookApiVersionSchema.exactOptional(),
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  check_cert: WebhookCheckCertSchema.exactOptional(),
  created: ChangedSchema.exactOptional(),
  created_by: ChangedBySchema.exactOptional(),
  id: IdSchema.exactOptional(),
  name: NameSchema.exactOptional(),
  url: WebhookURLSchema,
})

export type WebhookSchema = z.infer<typeof WebhookSchema>

export const WebhookListSchema = z.array(WebhookSchema)

export type WebhookListSchema = z.infer<typeof WebhookListSchema>

export const EventSchema = z
  .object({
    content: EventContentSchema.exactOptional(),
    event_type: EventTypeSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    object_type: EventObjectTypeSchema.exactOptional(),
    ocurred_at: EventOccurredAtSchema.exactOptional(),
    webhooks: WebhookListSchema.exactOptional(),
  })
  .meta({ readOnly: true })

export type EventSchema = z.infer<typeof EventSchema>

export const FindingBulkIdsSchema = z.object({
  ids: z.array(z.string()).meta({ description: 'Array of finding ids' }),
})

export type FindingBulkIdsSchema = z.infer<typeof FindingBulkIdsSchema>

export const FindingBulkRetestSchema = z.intersection(
  FindingBulkIdsSchema,
  z.object({ scan_profile: ScanProfileSchema.exactOptional() }),
)

export type FindingBulkRetestSchema = z.infer<typeof FindingBulkRetestSchema>

export const FindingUpdateSchema = z.object({
  assignee: AssigneeSchema.exactOptional(),
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  comment: z.string().meta({ description: 'User comment left on the finding.' }).exactOptional(),
  cvss_score: FindingCVSSScoreSchema.exactOptional(),
  cvss_vector: FindingCVSSVectorSchema.exactOptional(),
  definition: DefinitionSchema.exactOptional(),
  evidence: z
    .string()
    .meta({ description: 'Evidence for the finding.', readOnly: true })
    .exactOptional(),
  extra: z
    .string()
    .meta({ description: 'Extra data for the finding.', readOnly: true })
    .exactOptional(),
  fix: z
    .string()
    .meta({ description: 'Fix sugestion for the vulnerability and framework', readOnly: true })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  insertion_point: FindingInsertionPointSchema.exactOptional(),
  labels: z.array(z.string()).meta({ description: 'User labels for the finding.' }).exactOptional(),
  last_found: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date time of the last time the vulnerability was found.',
      examples: ['2018-02-19T18:58:50.906015Z'],
      readOnly: true,
    })
    .exactOptional(),
  method: MethodSchema.exactOptional(),
  parameter: z
    .string()
    .meta({ description: 'Vulnerable paramenter.', readOnly: true })
    .exactOptional(),
  params: z.string().meta({ description: 'Request parameters', readOnly: true }).exactOptional(),
  path: z.string().meta({ description: 'Finding path.', readOnly: true }).exactOptional(),
  reporter: ReporterSchema.exactOptional(),
  requests: RequestsSchema.exactOptional(),
  scans: z
    .array(z.string())
    .meta({ description: 'Scan ids where this finding was present.', readOnly: true })
    .exactOptional(),
  severity: FindingSeveritySchema.exactOptional(),
  state: FindingStateSchema.exactOptional(),
  target: TargetSimpleSchema.exactOptional(),
  url: z.string().meta({ description: 'Full finding URL', readOnly: true }).exactOptional(),
  value: z.string().meta({ description: 'Value for parameter.', readOnly: true }).exactOptional(),
})

export type FindingUpdateSchema = z.infer<typeof FindingUpdateSchema>

export const FindingBulkUpdateSchema = z.intersection(FindingBulkIdsSchema, FindingUpdateSchema)

export type FindingBulkUpdateSchema = z.infer<typeof FindingBulkUpdateSchema>

export const FrameworkSchema = z.object({
  desc: z.string().meta({ description: 'Framework description' }).exactOptional(),
  id: IdSchema.exactOptional(),
  name: IdSchema.exactOptional(),
})

export type FrameworkSchema = z.infer<typeof FrameworkSchema>

export const IntegrationFieldsSchema = z.object({
  heroku: z.boolean().exactOptional(),
  jira_cloud: z.boolean().exactOptional(),
  jira_server: z.boolean().exactOptional(),
  slack: z.boolean().exactOptional(),
})

export type IntegrationFieldsSchema = z.infer<typeof IntegrationFieldsSchema>

export const IntegrationsSchema = z
  .object({
    available: IntegrationFieldsSchema.exactOptional(),
    installed: IntegrationFieldsSchema.exactOptional(),
  })
  .meta({ description: 'Available and installed integrations' })

export type IntegrationsSchema = z.infer<typeof IntegrationsSchema>

export const AccountPlanIdSchema = z
  .string()
  .meta({ description: 'Current plan id', examples: ['jMXUw-BE_2vd'], readOnly: true })

export type AccountPlanIdSchema = z.infer<typeof AccountPlanIdSchema>

export const InvoiceSchema = z.object({
  amount_due: z.int().meta({ description: 'Amount remaining to pay in cents' }).exactOptional(),
  amount_paid: z.int().meta({ description: 'Amount already paid in cents' }).exactOptional(),
  currency_code: CurrencyCodeSchema.exactOptional(),
  discounts: z
    .array(
      z.object({
        amount: z.int().meta({ description: 'Discounted amount in cents' }).exactOptional(),
        description: z.string().meta({ description: 'Discount description' }).exactOptional(),
      }),
    )
    .exactOptional(),
  line_items: z
    .array(
      z.object({
        amount: z.int().meta({ description: 'Total amount in cents' }).exactOptional(),
        description: z.string().meta({ description: 'Charge description' }).exactOptional(),
        discount_amount: z.int().meta({ description: 'Discount amount in cents' }).exactOptional(),
        quantity: z.int().meta({ description: 'Units charged' }).exactOptional(),
        tax_amount: z.int().meta({ description: 'Tax amount in cents' }).exactOptional(),
        unit_amount: z.int().meta({ description: 'Price per unit in cents' }).exactOptional(),
      }),
    )
    .exactOptional(),
  plan: z.string().meta({ description: 'Plan name' }).exactOptional(),
  plan_id: AccountPlanIdSchema.exactOptional(),
  sub_total: z.int().meta({ description: 'Price before taxes in cents' }).exactOptional(),
  taxes: z
    .array(
      z.object({
        tax_amount: z.int().meta({ description: 'Amount of tax in cents' }).exactOptional(),
        tax_name: z.string().meta({ description: 'Name of applied tax' }).exactOptional(),
        tax_rate: z.float32().meta({ description: 'Tax rate' }).exactOptional(),
      }),
    )
    .exactOptional(),
  total: z.int().meta({ description: 'Price after taxes in cents' }).exactOptional(),
})

export type InvoiceSchema = z.infer<typeof InvoiceSchema>

export const JiraIssueIdSchema = z
  .string()
  .meta({ description: 'Jira issue id connected to this finding' })

export type JiraIssueIdSchema = z.infer<typeof JiraIssueIdSchema>

export const JiraSelectiveSyncSchema = z
  .boolean()
  .meta({ description: 'Selective sync active for this finding.' })

export type JiraSelectiveSyncSchema = z.infer<typeof JiraSelectiveSyncSchema>

export const JiraFindingSchema = z.object({
  issue_id: JiraIssueIdSchema.exactOptional(),
  selective_sync: JiraSelectiveSyncSchema.exactOptional(),
})

export type JiraFindingSchema = z.infer<typeof JiraFindingSchema>

export const JiraIssuePrioritySchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Jira issue priority id', examples: ['3'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Jira issue priority name', examples: ['Medium'] })
      .exactOptional(),
  })
  .meta({ description: 'Jira issue priority.' })

export type JiraIssuePrioritySchema = z.infer<typeof JiraIssuePrioritySchema>

export const JiraIssueStatusSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Jira issue status id', examples: ['10003'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Jira issue status name', examples: ['Backlog'] })
      .exactOptional(),
  })
  .meta({ description: 'Jira issue status.' })

export type JiraIssueStatusSchema = z.infer<typeof JiraIssueStatusSchema>

export const JiraIssueTypeSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Jira issue type id', examples: ['10003'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Jira issue type name', examples: ['Story'] })
      .exactOptional(),
  })
  .meta({ description: 'Jira issue type.' })

export type JiraIssueTypeSchema = z.infer<typeof JiraIssueTypeSchema>

export const JiraProjectSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Jira project id', examples: ['10001'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Jira project name', examples: ['Project'] })
      .exactOptional(),
  })
  .meta({ description: 'Jira project.' })

export type JiraProjectSchema = z.infer<typeof JiraProjectSchema>

export const JiraAllowJiraSchema = z
  .boolean()
  .meta({ description: 'Is this target allowed Jira integration.' })

export type JiraAllowJiraSchema = z.infer<typeof JiraAllowJiraSchema>

export const JiraAutoSyncSchema = z
  .boolean()
  .meta({ description: 'Automatically synchronise all findings to Jira issues.' })

export type JiraAutoSyncSchema = z.infer<typeof JiraAutoSyncSchema>

export const JiraIssueTypeIdSchema = z
  .string()
  .meta({ description: 'Id of the issue type to be created in Jira.' })

export type JiraIssueTypeIdSchema = z.infer<typeof JiraIssueTypeIdSchema>

export const JiraPriorityMappingSchema = z.object({
  '10': z
    .string()
    .meta({
      description: 'Id of the Jira priority that low severity findings should be mapped to.',
    })
    .exactOptional(),
  '20': z
    .string()
    .meta({
      description: 'Id of the Jira priority that medium severity findings should be mapped to.',
    })
    .exactOptional(),
  '30': z
    .string()
    .meta({ description: 'Id of the Jira status that high severity findings should be mapped to.' })
    .exactOptional(),
})

export type JiraPriorityMappingSchema = z.infer<typeof JiraPriorityMappingSchema>

export const JiraProjectIdSchema = z
  .string()
  .meta({ description: 'Id of the Jira project where issues for this target will be created.' })

export type JiraProjectIdSchema = z.infer<typeof JiraProjectIdSchema>

export const JiraStatusMappingSchema = z.object({
  accepted: z
    .string()
    .meta({ description: 'Id of the Jira status that `accepted` findings should be mapped to.' })
    .exactOptional(),
  fixed: z
    .string()
    .meta({ description: 'Id of the Jira status that `fixed` findings should be mapped to.' })
    .exactOptional(),
  invalid: z
    .string()
    .meta({ description: 'Id of the Jira status that `invalid` findings should be mapped to.' })
    .exactOptional(),
  notfixed: z
    .string()
    .meta({ description: 'Id of the Jira status that `notfixed` findings should be mapped to.' })
    .exactOptional(),
})

export type JiraStatusMappingSchema = z.infer<typeof JiraStatusMappingSchema>

export const JiraScopeSchema = z.object({
  allow_jira: JiraAllowJiraSchema.exactOptional(),
  auto_sync: JiraAutoSyncSchema.exactOptional(),
  issue_type_id: JiraIssueTypeIdSchema.exactOptional(),
  priority_mapping: JiraPriorityMappingSchema.exactOptional(),
  project_id: JiraProjectIdSchema.exactOptional(),
  status_mapping: JiraStatusMappingSchema.exactOptional(),
})

export type JiraScopeSchema = z.infer<typeof JiraScopeSchema>

export const KeySchema = z.object({
  id: IdSchema.exactOptional(),
  key: TokenSchema.exactOptional(),
  name: IdSchema.exactOptional(),
})

export type KeySchema = z.infer<typeof KeySchema>

export const LabelSchema = z.object({
  id: IdSchema.exactOptional(),
  name: NameSchema.exactOptional(),
})

export type LabelSchema = z.infer<typeof LabelSchema>

export const UsernameSchema = z.string().meta({ examples: ['example@probely.com'] })

export type UsernameSchema = z.infer<typeof UsernameSchema>

export const LoginSchema = z.object({ password: PasswordSchema, username: UsernameSchema })

export type LoginSchema = z.infer<typeof LoginSchema>

export const ScanDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Date time of next scan' })

export type ScanDateTimeSchema = z.infer<typeof ScanDateTimeSchema>

export const RecurrenceSchema = z
  .enum(['d', 'w', 'm', 'q', ''])
  .meta({
    description:
      "Scan recurrence:\n  * d - daily\n  * w - weekly\n  * m - monthly\n  * q - quarterly\n  * '' - no recurrence\n",
  })

export type RecurrenceSchema = z.infer<typeof RecurrenceSchema>

export const ScheduledSchema = z.object({
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  date_time: ScanDateTimeSchema.exactOptional(),
  id: z
    .string()
    .meta({ description: 'Scheduled object id', examples: ['QJxMvgPebu0e'] })
    .exactOptional(),
  recurrence: RecurrenceSchema.exactOptional(),
  target: TargetSimpleSchema.exactOptional(),
})

export type ScheduledSchema = z.infer<typeof ScheduledSchema>

export const SlackSchema = z
  .object({
    notify_finding_fixed: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of fixed findings.' })
      .exactOptional(),
    notify_high_findings: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of new high severity findings.' })
      .exactOptional(),
    notify_low_findings: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of new low severity findings.' })
      .exactOptional(),
    notify_medium_findings: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of new medium severity findings.' })
      .exactOptional(),
    notify_scan_completed: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of completed scans.' })
      .exactOptional(),
    notify_scan_started: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of started scans.' })
      .exactOptional(),
    webhook_url: z
      .string()
      .default('')
      .meta({ description: 'Slack notification webhook url.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for slack notifications' })

export type SlackSchema = z.infer<typeof SlackSchema>

export const CouponsSchema = z
  .array(z.string())
  .meta({ description: 'Coupon ids', writeOnly: true })

export type CouponsSchema = z.infer<typeof CouponsSchema>

export const TargetIdsSchema = z.array(IdSchema)

export type TargetIdsSchema = z.infer<typeof TargetIdsSchema>

export const SubscriptionSchema = z.object({
  coupon_ids: CouponsSchema.exactOptional(),
  plan_id: AccountPlanIdSchema.exactOptional(),
  target_ids: TargetIdsSchema.exactOptional(),
})

export type SubscriptionSchema = z.infer<typeof SubscriptionSchema>

export const VulnerabilityDefinitionSchema = z
  .object({
    changed: ChangedSchema.exactOptional(),
    desc: DescSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    name: NameSchema.exactOptional(),
  })
  .meta({ readOnly: true })

export type VulnerabilityDefinitionSchema = z.infer<typeof VulnerabilityDefinitionSchema>

export const EmailTokenSchema = z
  .string()
  .meta({
    description: 'Reset token received in the user email',
    examples: ['KJUUCY2VIVEHO5KJGVHQ====-PJZXGNKSGNQVSODFPJGQ====-GYZDKOI=-8065bfbf8a0192774f3f/'],
  })

export type EmailTokenSchema = z.infer<typeof EmailTokenSchema>

export const PaginationCountSchema = z
  .int()
  .meta({ description: 'Number of objects in the response.', examples: [6] })

export type PaginationCountSchema = z.infer<typeof PaginationCountSchema>

export const PaginationLengthSchema = z
  .int()
  .default(10)
  .meta({ description: 'Number of objects per page.', examples: [10] })

export type PaginationLengthSchema = z.infer<typeof PaginationLengthSchema>

export const PaginationPageSchema = z
  .int()
  .default(1)
  .meta({ description: 'Current page.', examples: [1] })

export type PaginationPageSchema = z.infer<typeof PaginationPageSchema>

export const PaginationPageTotalSchema = z
  .int()
  .meta({ description: 'Number of pages.', examples: [1] })

export type PaginationPageTotalSchema = z.infer<typeof PaginationPageTotalSchema>

export const TokenBodySchema = z
  .string()
  .meta({
    description: 'Authentication token',
    examples: [
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
    ],
  })

export type TokenBodySchema = z.infer<typeof TokenBodySchema>

export const TtlSchema = z
  .int()
  .meta({ description: 'Token time to live in seconds', examples: [31536000] })

export type TtlSchema = z.infer<typeof TtlSchema>

export const VerificationTypeSchema = z
  .enum(['dns', 'file'])
  .meta({
    description:
      'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  })

export type VerificationTypeSchema = z.infer<typeof VerificationTypeSchema>

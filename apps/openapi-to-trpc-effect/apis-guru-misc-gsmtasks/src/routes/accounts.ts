import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AccountBillingMethodEnumSchema,
  AccountOwnerChangeSchema,
  AccountSchema,
  AccountStateEnumSchema,
  AccountStripePaymentMethodAttachSchema,
  AccountStripePaymentMethodDetachSchema,
  AccountStripePaymentMethodGetSchema,
  AccountStripePaymentMethodSetDefaultSchema,
  AccountStripePaymentMethodsSchema,
  AccountStripeSetupAttemptGetSchema,
  AccountStripeSetupIntentCreateSchema,
  AccountStripeSetupIntentGetSchema,
  AccountStripeSetupIntentsGetSchema,
  AccountUserSchema,
  BlankEnumSchema,
  CountryCodeEnumSchema,
  DateFormatEnumSchema,
  DistanceUnitsEnumSchema,
  FeatureAddressAutosuggestProviderEnumSchema,
  LanguageEnumSchema,
  NestedAddressSchema,
  ObjectiveEnumSchema,
  PaginatedAccountListSchema,
  TaskExpiryStateEnumSchema,
  TimeFormatEnumSchema,
  TimezoneEnumSchema,
  Type21dEnumSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__gt: Schema.optionalKey(Schema.String),
          created_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__gte: Schema.optionalKey(Schema.String),
          created_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lt: Schema.optionalKey(Schema.String),
          created_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lte: Schema.optionalKey(Schema.String),
          created_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          updated_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__gt: Schema.optionalKey(Schema.String),
          updated_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__gte: Schema.optionalKey(Schema.String),
          updated_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lt: Schema.optionalKey(Schema.String),
          updated_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lte: Schema.optionalKey(Schema.String),
          updated_at__lte_or_isnull: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAccountListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
          assignee_proximity_radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          auto_assign_max_distance: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({
              description: 'How far can a task be auto assigned to a worker in meters?',
            }),
          ),
          auto_assign_max_tasks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'How many tasks can be auto assigned to a worker?' }),
          ),
          auto_assign_optimize: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Check the optimizer results before assignment?',
            }),
          ),
          auto_assign_orders: Schema.optionalKey(Schema.Boolean),
          auto_assign_rotate: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            }),
          ),
          auto_assign_time_before: Schema.optionalKey(Schema.NullOr(Schema.String)),
          billing_address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          billing_company: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_country: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          billing_method: AccountBillingMethodEnumSchema.annotate({ readOnly: true }),
          billing_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_phone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          billing_vatin: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          calendar_task_template: Schema.String.annotate({ readOnly: true }),
          country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
          custom_integration_url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({ readOnly: true }),
          dashboard_task_template: Schema.String.annotate({ readOnly: true }),
          dashboard_worker_limit: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          date_format: Schema.optionalKey(DateFormatEnumSchema),
          distance_units: Schema.optionalKey(DistanceUnitsEnumSchema),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          feature_address_autosuggest_provider: Schema.optionalKey(
            FeatureAddressAutosuggestProviderEnumSchema,
          ),
          feature_app_task_search: Schema.optionalKey(Schema.Boolean),
          feature_change_task_account: Schema.Boolean.annotate({ readOnly: true }),
          feature_document_signing: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Allow choosing documents to sign.' }),
          ),
          feature_geocoding_country_code: CountryCodeEnumSchema.annotate({
            description: 'Limit geocoding to the selected country.',
            readOnly: true,
          }),
          feature_navigation_app_selection: Schema.optionalKey(Schema.Boolean),
          feature_navigation_use_address: Schema.optionalKey(Schema.Boolean),
          feature_show_tutorial: Schema.optionalKey(Schema.Boolean),
          feature_show_unassigned_to_workers: Schema.optionalKey(Schema.Boolean),
          feature_task_accept: Schema.optionalKey(Schema.Boolean),
          feature_task_created_sound: Schema.optionalKey(Schema.Boolean),
          feature_task_reject: Schema.optionalKey(Schema.Boolean),
          feature_tracker_reviews_allowed: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(LanguageEnumSchema),
          managers: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
            { readOnly: true },
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          notification_emails: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 254, {
                  expected: 'a string of at most 254 characters',
                }),
              ),
            ),
          ),
          optimization_objective: Schema.optionalKey(
            ObjectiveEnumSchema.annotate({
              description: 'Specify the default objective for your optimizationions',
            }),
          ),
          optimize_after_create: Schema.optionalKey(Schema.Boolean),
          owner: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
          reference_autogenerate: Schema.optionalKey(Schema.Boolean),
          reference_length: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          reference_offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          reference_prefix: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          registry_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          review_emails: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 254, {
                  expected: 'a string of at most 254 characters',
                }),
              ),
            ),
          ),
          route_end_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
          route_start_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
          slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
            readOnly: true,
          }),
          state: AccountStateEnumSchema.annotate({ readOnly: true }),
          stripe_customer_id: Schema.String.annotate({ readOnly: true }),
          stripe_payment_method_id: Schema.String.annotate({
            description: 'Reflects current default payment method. For reference only. ',
            readOnly: true,
          }),
          task_duration: Schema.optionalKey(Schema.Struct({})),
          task_expiry_duration_from_complete_after: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
          ),
          task_expiry_duration_from_complete_before: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
          ),
          task_expiry_state: Schema.optionalKey(TaskExpiryStateEnumSchema),
          time_format: Schema.optionalKey(TimeFormatEnumSchema),
          timezone: Schema.optionalKey(TimezoneEnumSchema),
          type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
          vatin: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          website: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          workers: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
          assignee_proximity_radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          auto_assign_max_distance: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({
              description: 'How far can a task be auto assigned to a worker in meters?',
            }),
          ),
          auto_assign_max_tasks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'How many tasks can be auto assigned to a worker?' }),
          ),
          auto_assign_optimize: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Check the optimizer results before assignment?',
            }),
          ),
          auto_assign_orders: Schema.optionalKey(Schema.Boolean),
          auto_assign_rotate: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            }),
          ),
          auto_assign_time_before: Schema.optionalKey(Schema.NullOr(Schema.String)),
          billing_address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          billing_company: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_country: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          billing_method: Schema.optionalKey(
            AccountBillingMethodEnumSchema.annotate({ readOnly: true }),
          ),
          billing_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          billing_phone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          billing_vatin: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          calendar_task_template: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
          custom_integration_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          dashboard_task_template: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          dashboard_worker_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          date_format: Schema.optionalKey(DateFormatEnumSchema),
          distance_units: Schema.optionalKey(DistanceUnitsEnumSchema),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          feature_address_autosuggest_provider: Schema.optionalKey(
            FeatureAddressAutosuggestProviderEnumSchema,
          ),
          feature_app_task_search: Schema.optionalKey(Schema.Boolean),
          feature_change_task_account: Schema.optionalKey(
            Schema.Boolean.annotate({ readOnly: true }),
          ),
          feature_document_signing: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Allow choosing documents to sign.' }),
          ),
          feature_geocoding_country_code: Schema.optionalKey(
            CountryCodeEnumSchema.annotate({
              description: 'Limit geocoding to the selected country.',
              readOnly: true,
            }),
          ),
          feature_navigation_app_selection: Schema.optionalKey(Schema.Boolean),
          feature_navigation_use_address: Schema.optionalKey(Schema.Boolean),
          feature_show_tutorial: Schema.optionalKey(Schema.Boolean),
          feature_show_unassigned_to_workers: Schema.optionalKey(Schema.Boolean),
          feature_task_accept: Schema.optionalKey(Schema.Boolean),
          feature_task_created_sound: Schema.optionalKey(Schema.Boolean),
          feature_task_reject: Schema.optionalKey(Schema.Boolean),
          feature_tracker_reviews_allowed: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(LanguageEnumSchema),
          managers: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          notification_emails: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 254, {
                  expected: 'a string of at most 254 characters',
                }),
              ),
            ),
          ),
          optimization_objective: Schema.optionalKey(
            ObjectiveEnumSchema.annotate({
              description: 'Specify the default objective for your optimizationions',
            }),
          ),
          optimize_after_create: Schema.optionalKey(Schema.Boolean),
          owner: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          reference_autogenerate: Schema.optionalKey(Schema.Boolean),
          reference_length: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          reference_offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          reference_prefix: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          registry_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          review_emails: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 254, {
                  expected: 'a string of at most 254 characters',
                }),
              ),
            ),
          ),
          route_end_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
          route_start_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
          slug: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
          ),
          state: Schema.optionalKey(AccountStateEnumSchema.annotate({ readOnly: true })),
          stripe_customer_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          stripe_payment_method_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reflects current default payment method. For reference only. ',
              readOnly: true,
            }),
          ),
          task_duration: Schema.optionalKey(Schema.Struct({})),
          task_expiry_duration_from_complete_after: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
          ),
          task_expiry_duration_from_complete_before: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
          ),
          task_expiry_state: Schema.optionalKey(TaskExpiryStateEnumSchema),
          time_format: Schema.optionalKey(TimeFormatEnumSchema),
          timezone: Schema.optionalKey(TimezoneEnumSchema),
          type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vatin: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          website: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          workers: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdBraintreeCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdChangeOwner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          owner: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountOwnerChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdManagers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdManagers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          display_name: Schema.String.annotate({ readOnly: true }),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          first_name: Schema.String.annotate({ readOnly: true }),
          is_on_duty: Schema.Boolean.annotate({ readOnly: true }),
          last_name: Schema.String.annotate({ readOnly: true }),
          phone: Schema.String.annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsIdManagers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeAttachPaymentMethod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          set_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          stripe_customer_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          stripe_payment_method_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Reflects current default payment method. For reference only. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStripePaymentMethodAttachSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeCreateSetupIntent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          payment_method_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStripeSetupIntentCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdStripeCreateSetupIntent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          payment_method_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStripeSetupIntentCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeDetachPaymentMethod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          stripe_payment_method_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Reflects current default payment method. For reference only. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStripePaymentMethodDetachSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetPaymentMethod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStripePaymentMethodGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetSetupAttempt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStripeSetupAttemptGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetSetupIntent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStripeSetupIntentGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripePaymentMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStripePaymentMethodsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeSetDefaultPaymentMethod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          stripe_payment_method_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Reflects current default payment method. For reference only. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStripePaymentMethodSetDefaultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeSetupIntents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStripeSetupIntentsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdWorkers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdWorkers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          display_name: Schema.String.annotate({ readOnly: true }),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          first_name: Schema.String.annotate({ readOnly: true }),
          is_on_duty: Schema.Boolean.annotate({ readOnly: true }),
          last_name: Schema.String.annotate({ readOnly: true }),
          phone: Schema.String.annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsIdWorkers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          created_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__gt: v.string(),
          created_at__gt_or_isnull: v.string(),
          created_at__gte: v.string(),
          created_at__gte_or_isnull: v.string(),
          created_at__lt: v.string(),
          created_at__lt_or_isnull: v.string(),
          created_at__lte: v.string(),
          created_at__lte_or_isnull: v.string(),
          cursor: v.pipe(v.number(), v.integer()),
          format: v.picklist(['json', 'xlsx']),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          updated_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__gt: v.string(),
          updated_at__gt_or_isnull: v.string(),
          updated_at__gte: v.string(),
          updated_at__gte_or_isnull: v.string(),
          updated_at__lt: v.string(),
          updated_at__lt_or_isnull: v.string(),
          updated_at__lte: v.string(),
          updated_at__lte_or_isnull: v.string(),
        }),
      ),
    )
    .output(PaginatedAccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        address: v.optional(v.nullable(NestedAddressSchema)),
        assignee_proximity_radius: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
        auto_assign_max_distance: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('How far can a task be auto assigned to a worker in meters?'),
          ),
        ),
        auto_assign_max_tasks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('How many tasks can be auto assigned to a worker?'),
          ),
        ),
        auto_assign_optimize: v.optional(
          v.pipe(v.boolean(), v.description('Check the optimizer results before assignment?')),
        ),
        auto_assign_orders: v.optional(v.boolean()),
        auto_assign_rotate: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            ),
          ),
        ),
        auto_assign_time_before: v.optional(v.nullable(v.string())),
        billing_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        billing_company: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        billing_method: v.pipe(AccountBillingMethodEnumSchema, v.metadata({ readOnly: true })),
        billing_name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        billing_vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        calendar_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
        country_code: v.optional(v.union([CountryCodeEnumSchema, BlankEnumSchema])),
        custom_integration_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        dashboard_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
        dashboard_worker_limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.metadata({ readOnly: true }),
        ),
        date_format: v.optional(DateFormatEnumSchema),
        distance_units: v.optional(DistanceUnitsEnumSchema),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        feature_address_autosuggest_provider: v.optional(
          FeatureAddressAutosuggestProviderEnumSchema,
        ),
        feature_app_task_search: v.optional(v.boolean()),
        feature_change_task_account: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        feature_document_signing: v.optional(
          v.pipe(v.boolean(), v.description('Allow choosing documents to sign.')),
        ),
        feature_geocoding_country_code: v.pipe(
          CountryCodeEnumSchema,
          v.description('Limit geocoding to the selected country.'),
          v.metadata({ readOnly: true }),
        ),
        feature_navigation_app_selection: v.optional(v.boolean()),
        feature_navigation_use_address: v.optional(v.boolean()),
        feature_show_tutorial: v.optional(v.boolean()),
        feature_show_unassigned_to_workers: v.optional(v.boolean()),
        feature_task_accept: v.optional(v.boolean()),
        feature_task_created_sound: v.optional(v.boolean()),
        feature_task_reject: v.optional(v.boolean()),
        feature_tracker_reviews_allowed: v.optional(v.boolean()),
        language: v.optional(LanguageEnumSchema),
        managers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        notification_emails: v.optional(
          v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        ),
        optimization_objective: v.optional(
          v.pipe(
            ObjectiveEnumSchema,
            v.description('Specify the default objective for your optimizationions'),
          ),
        ),
        optimize_after_create: v.optional(v.boolean()),
        owner: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        reference_autogenerate: v.optional(v.boolean()),
        reference_length: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference_offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference_prefix: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        registry_code: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        review_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        route_end_address: v.optional(v.nullable(NestedAddressSchema)),
        route_start_address: v.optional(v.nullable(NestedAddressSchema)),
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(AccountStateEnumSchema, v.metadata({ readOnly: true })),
        stripe_customer_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        stripe_payment_method_id: v.pipe(
          v.string(),
          v.description('Reflects current default payment method. For reference only. '),
          v.metadata({ readOnly: true }),
        ),
        task_duration: v.optional(v.object({})),
        task_expiry_duration_from_complete_after: v.optional(
          v.pipe(v.nullable(v.object({})), v.description('HH:mm:ss')),
        ),
        task_expiry_duration_from_complete_before: v.optional(
          v.pipe(v.nullable(v.object({})), v.description('HH:mm:ss')),
        ),
        task_expiry_state: v.optional(TaskExpiryStateEnumSchema),
        time_format: v.optional(TimeFormatEnumSchema),
        timezone: v.optional(TimezoneEnumSchema),
        type: v.optional(v.union([Type21dEnumSchema, BlankEnumSchema])),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        website: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        workers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        address: v.optional(v.nullable(NestedAddressSchema)),
        assignee_proximity_radius: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
        auto_assign_max_distance: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('How far can a task be auto assigned to a worker in meters?'),
          ),
        ),
        auto_assign_max_tasks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('How many tasks can be auto assigned to a worker?'),
          ),
        ),
        auto_assign_optimize: v.optional(
          v.pipe(v.boolean(), v.description('Check the optimizer results before assignment?')),
        ),
        auto_assign_orders: v.optional(v.boolean()),
        auto_assign_rotate: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            ),
          ),
        ),
        auto_assign_time_before: v.optional(v.nullable(v.string())),
        billing_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        billing_company: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        billing_method: v.optional(
          v.pipe(AccountBillingMethodEnumSchema, v.metadata({ readOnly: true })),
        ),
        billing_name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        billing_vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        calendar_task_template: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        country_code: v.optional(v.union([CountryCodeEnumSchema, BlankEnumSchema])),
        custom_integration_url: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        dashboard_task_template: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        dashboard_worker_limit: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        date_format: v.optional(DateFormatEnumSchema),
        distance_units: v.optional(DistanceUnitsEnumSchema),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        feature_address_autosuggest_provider: v.optional(
          FeatureAddressAutosuggestProviderEnumSchema,
        ),
        feature_app_task_search: v.optional(v.boolean()),
        feature_change_task_account: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        feature_document_signing: v.optional(
          v.pipe(v.boolean(), v.description('Allow choosing documents to sign.')),
        ),
        feature_geocoding_country_code: v.optional(
          v.pipe(
            CountryCodeEnumSchema,
            v.description('Limit geocoding to the selected country.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        feature_navigation_app_selection: v.optional(v.boolean()),
        feature_navigation_use_address: v.optional(v.boolean()),
        feature_show_tutorial: v.optional(v.boolean()),
        feature_show_unassigned_to_workers: v.optional(v.boolean()),
        feature_task_accept: v.optional(v.boolean()),
        feature_task_created_sound: v.optional(v.boolean()),
        feature_task_reject: v.optional(v.boolean()),
        feature_tracker_reviews_allowed: v.optional(v.boolean()),
        language: v.optional(LanguageEnumSchema),
        managers: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        notification_emails: v.optional(
          v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        ),
        optimization_objective: v.optional(
          v.pipe(
            ObjectiveEnumSchema,
            v.description('Specify the default objective for your optimizationions'),
          ),
        ),
        optimize_after_create: v.optional(v.boolean()),
        owner: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        reference_autogenerate: v.optional(v.boolean()),
        reference_length: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference_offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference_prefix: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        registry_code: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        review_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        route_end_address: v.optional(v.nullable(NestedAddressSchema)),
        route_start_address: v.optional(v.nullable(NestedAddressSchema)),
        slug: v.optional(
          v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
        ),
        state: v.optional(v.pipe(AccountStateEnumSchema, v.metadata({ readOnly: true }))),
        stripe_customer_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        stripe_payment_method_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Reflects current default payment method. For reference only. '),
            v.metadata({ readOnly: true }),
          ),
        ),
        task_duration: v.optional(v.object({})),
        task_expiry_duration_from_complete_after: v.optional(
          v.pipe(v.nullable(v.object({})), v.description('HH:mm:ss')),
        ),
        task_expiry_duration_from_complete_before: v.optional(
          v.pipe(v.nullable(v.object({})), v.description('HH:mm:ss')),
        ),
        task_expiry_state: v.optional(TaskExpiryStateEnumSchema),
        time_format: v.optional(TimeFormatEnumSchema),
        timezone: v.optional(TimezoneEnumSchema),
        type: v.optional(v.union([Type21dEnumSchema, BlankEnumSchema])),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        website: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        workers: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdBraintreeCustomer: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdChangeOwner: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        owner: v.pipe(v.string(), v.url()),
      }),
    )
    .output(AccountOwnerChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdManagers: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdManagers: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        email: v.pipe(v.string(), v.email()),
        first_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        last_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        phone: v.pipe(v.string(), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    )
    .output(AccountUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsIdManagers: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeAttachPaymentMethod: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        set_default: v.optional(v.boolean(), true),
        stripe_customer_id: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        stripe_payment_method_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Reflects current default payment method. For reference only. '),
        ),
      }),
    )
    .output(AccountStripePaymentMethodAttachSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeCreateSetupIntent: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_method_id: v.pipe(v.string(), v.maxCodePoints(100)),
      }),
    )
    .output(AccountStripeSetupIntentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdStripeCreateSetupIntent: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_method_id: v.pipe(v.string(), v.maxCodePoints(100)),
      }),
    )
    .output(AccountStripeSetupIntentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeDetachPaymentMethod: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        stripe_payment_method_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Reflects current default payment method. For reference only. '),
        ),
      }),
    )
    .output(AccountStripePaymentMethodDetachSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetPaymentMethod: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountStripePaymentMethodGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetSetupAttempt: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountStripeSetupAttemptGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetSetupIntent: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountStripeSetupIntentGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripePaymentMethods: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountStripePaymentMethodsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeSetDefaultPaymentMethod: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        stripe_payment_method_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Reflects current default payment method. For reference only. '),
        ),
      }),
    )
    .output(AccountStripePaymentMethodSetDefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeSetupIntents: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountStripeSetupIntentsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdWorkers: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdWorkers: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        email: v.pipe(v.string(), v.email()),
        first_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        last_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        phone: v.pipe(v.string(), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    )
    .output(AccountUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsIdWorkers: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

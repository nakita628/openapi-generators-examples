import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountBillingMethodEnumSchema,
  AccountStateEnumSchema,
  BlankEnumSchema,
  CountryCodeEnumSchema,
  DateFormatEnumSchema,
  DistanceUnitsEnumSchema,
  FeatureAddressAutosuggestProviderEnumSchema,
  LanguageEnumSchema,
  NestedAddressSchema,
  ObjectiveEnumSchema,
  TaskExpiryStateEnumSchema,
  TimeFormatEnumSchema,
  TimezoneEnumSchema,
  Type21dEnumSchema,
} from '../components'

export const getAccounts = os
  .route({ method: 'GET', path: '/accounts/', tags: ['accounts'] })
  .input(
    v.object({
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsId = os
  .route({ method: 'GET', path: '/accounts/{id}/', tags: ['accounts'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsId = os
  .route({ method: 'PUT', path: '/accounts/{id}/', tags: ['accounts'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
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
      feature_address_autosuggest_provider: v.optional(FeatureAddressAutosuggestProviderEnumSchema),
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
      notification_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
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
      slug: v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsId = os
  .route({ method: 'PATCH', path: '/accounts/{id}/', tags: ['accounts'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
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
      feature_address_autosuggest_provider: v.optional(FeatureAddressAutosuggestProviderEnumSchema),
      feature_app_task_search: v.optional(v.boolean()),
      feature_change_task_account: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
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
      notification_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdBraintreeCustomer = os
  .route({ method: 'GET', path: '/accounts/{id}/braintree_customer/', tags: ['accounts'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsIdChangeOwner = os
  .route({ method: 'POST', path: '/accounts/{id}/change_owner/', tags: ['accounts'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      owner: v.pipe(v.string(), v.url()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdManagers = os
  .route({ method: 'GET', path: '/accounts/{id}/managers/', tags: ['accounts'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsIdManagers = os
  .route({ method: 'POST', path: '/accounts/{id}/managers/', tags: ['accounts'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      email: v.pipe(v.string(), v.email()),
      first_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      last_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      phone: v.pipe(v.string(), v.metadata({ readOnly: true })),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsIdManagers = os
  .route({
    method: 'DELETE',
    path: '/accounts/{id}/managers/',
    tags: ['accounts'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsIdStripeAttachPaymentMethod = os
  .route({
    method: 'PUT',
    path: '/accounts/{id}/stripe_attach_payment_method/',
    tags: ['accounts'],
    description:
      "Action to (re)set the account stripe customer and payment method to new values.\nBy default the attached method will also be set as default.\nIf this is not desired, you can send\n\n    'set_default': False",
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      set_default: v.optional(v.optional(v.boolean(), true)),
      stripe_customer_id: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      stripe_payment_method_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Reflects current default payment method. For reference only. '),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsIdStripeCreateSetupIntent = os
  .route({
    method: 'POST',
    path: '/accounts/{id}/stripe_create_setup_intent/',
    tags: ['accounts'],
    description: 'Action to start a new setup intent.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      payment_method_id: v.pipe(v.string(), v.maxCodePoints(100)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsIdStripeCreateSetupIntent = os
  .route({
    method: 'PUT',
    path: '/accounts/{id}/stripe_create_setup_intent/',
    tags: ['accounts'],
    description: 'Action to start a new setup intent.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      payment_method_id: v.pipe(v.string(), v.maxCodePoints(100)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsIdStripeDetachPaymentMethod = os
  .route({
    method: 'PUT',
    path: '/accounts/{id}/stripe_detach_payment_method/',
    tags: ['accounts'],
    description:
      'Detached payment method from the customer.\nThe payment method itself will remain somewhere in stripe, but as its no longer linked to the customer,\nit might as well be deleted for us',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      stripe_payment_method_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Reflects current default payment method. For reference only. '),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripeGetPaymentMethod = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_get_payment_method/',
    tags: ['accounts'],
    description:
      'Fetch a single payment method from stripe.\nThis will also return non-attached payment methods (from setup intents for example)',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripeGetSetupAttempt = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_get_setup_attempt/',
    tags: ['accounts'],
    description: 'Fetch a single setup intent',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripeGetSetupIntent = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_get_setup_intent/',
    tags: ['accounts'],
    description: 'Fetch a single setup intent',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripePaymentMethods = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_payment_methods/',
    tags: ['accounts'],
    description:
      'Fetch all customer payment methods.\nThis includes all attached payment methods, default method_id',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsIdStripeSetDefaultPaymentMethod = os
  .route({
    method: 'PUT',
    path: '/accounts/{id}/stripe_set_default_payment_method/',
    tags: ['accounts'],
    description: 'Action to set a payment method to default.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      stripe_payment_method_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Reflects current default payment method. For reference only. '),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripeSetupIntents = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_setup_intents/',
    tags: ['accounts'],
    description: 'Fetch existing setup intents',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdWorkers = os
  .route({ method: 'GET', path: '/accounts/{id}/workers/', tags: ['accounts'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsIdWorkers = os
  .route({ method: 'POST', path: '/accounts/{id}/workers/', tags: ['accounts'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      email: v.pipe(v.string(), v.email()),
      first_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      last_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      phone: v.pipe(v.string(), v.metadata({ readOnly: true })),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsIdWorkers = os
  .route({
    method: 'DELETE',
    path: '/accounts/{id}/workers/',
    tags: ['accounts'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

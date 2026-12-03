import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      created_at__date: z.iso.date().exactOptional(),
      created_at__date_or_isnull: z.iso.date().exactOptional(),
      created_at__gt: z.string().exactOptional(),
      created_at__gt_or_isnull: z.string().exactOptional(),
      created_at__gte: z.string().exactOptional(),
      created_at__gte_or_isnull: z.string().exactOptional(),
      created_at__lt: z.string().exactOptional(),
      created_at__lt_or_isnull: z.string().exactOptional(),
      created_at__lte: z.string().exactOptional(),
      created_at__lte_or_isnull: z.string().exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      updated_at__date: z.iso.date().exactOptional(),
      updated_at__date_or_isnull: z.iso.date().exactOptional(),
      updated_at__gt: z.string().exactOptional(),
      updated_at__gt_or_isnull: z.string().exactOptional(),
      updated_at__gte: z.string().exactOptional(),
      updated_at__gte_or_isnull: z.string().exactOptional(),
      updated_at__lt: z.string().exactOptional(),
      updated_at__lt_or_isnull: z.string().exactOptional(),
      updated_at__lte: z.string().exactOptional(),
      updated_at__lte_or_isnull: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsId = os
  .route({ method: 'GET', path: '/accounts/{id}/', tags: ['accounts'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsId = os
  .route({ method: 'PUT', path: '/accounts/{id}/', tags: ['accounts'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      address: NestedAddressSchema.nullable().exactOptional(),
      assignee_proximity_radius: z.int().min(0).max(2147483647).exactOptional(),
      auto_assign_max_distance: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .nullable()
        .meta({ description: 'How far can a task be auto assigned to a worker in meters?' })
        .exactOptional(),
      auto_assign_max_tasks: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .nullable()
        .meta({ description: 'How many tasks can be auto assigned to a worker?' })
        .exactOptional(),
      auto_assign_optimize: z
        .boolean()
        .meta({ description: 'Check the optimizer results before assignment?' })
        .exactOptional(),
      auto_assign_orders: z.boolean().exactOptional(),
      auto_assign_rotate: z
        .object({})
        .nullable()
        .meta({
          description:
            'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
        })
        .exactOptional(),
      auto_assign_time_before: z.string().nullable().exactOptional(),
      billing_address: z.string().max(200).exactOptional(),
      billing_company: z.string().max(100).exactOptional(),
      billing_country: z.string().max(100).exactOptional(),
      billing_email: z.email().max(254).exactOptional(),
      billing_method: AccountBillingMethodEnumSchema.meta({ readOnly: true }),
      billing_name: z.string().max(100).exactOptional(),
      billing_phone: z.string().max(20).exactOptional(),
      billing_vatin: z.string().max(20).exactOptional(),
      calendar_task_template: z.string().meta({ readOnly: true }),
      country_code: z.xor([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
      custom_integration_url: z.url().meta({ readOnly: true }),
      dashboard_task_template: z.string().meta({ readOnly: true }),
      dashboard_worker_limit: z.int().meta({ readOnly: true }),
      date_format: DateFormatEnumSchema.exactOptional(),
      distance_units: DistanceUnitsEnumSchema.exactOptional(),
      email: z.email().max(254).exactOptional(),
      feature_address_autosuggest_provider:
        FeatureAddressAutosuggestProviderEnumSchema.exactOptional(),
      feature_app_task_search: z.boolean().exactOptional(),
      feature_change_task_account: z.boolean().meta({ readOnly: true }),
      feature_document_signing: z
        .boolean()
        .meta({ description: 'Allow choosing documents to sign.' })
        .exactOptional(),
      feature_geocoding_country_code: CountryCodeEnumSchema.meta({
        description: 'Limit geocoding to the selected country.',
        readOnly: true,
      }),
      feature_navigation_app_selection: z.boolean().exactOptional(),
      feature_navigation_use_address: z.boolean().exactOptional(),
      feature_show_tutorial: z.boolean().exactOptional(),
      feature_show_unassigned_to_workers: z.boolean().exactOptional(),
      feature_task_accept: z.boolean().exactOptional(),
      feature_task_created_sound: z.boolean().exactOptional(),
      feature_task_reject: z.boolean().exactOptional(),
      feature_tracker_reviews_allowed: z.boolean().exactOptional(),
      language: LanguageEnumSchema.exactOptional(),
      managers: z.url().meta({ readOnly: true }),
      name: z.string().max(100),
      notification_emails: z.array(z.email().max(254)).exactOptional(),
      optimization_objective: ObjectiveEnumSchema.meta({
        description: 'Specify the default objective for your optimizationions',
      }).exactOptional(),
      optimize_after_create: z.boolean().exactOptional(),
      owner: z.url().meta({ readOnly: true }),
      reference_autogenerate: z.boolean().exactOptional(),
      reference_length: z.int().min(-2147483648).max(2147483647).exactOptional(),
      reference_offset: z.int().min(-2147483648).max(2147483647).exactOptional(),
      reference_prefix: z.string().max(50).exactOptional(),
      registry_code: z.string().max(20).exactOptional(),
      review_emails: z.array(z.email().max(254)).exactOptional(),
      route_end_address: NestedAddressSchema.nullable().exactOptional(),
      route_start_address: NestedAddressSchema.nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .meta({ readOnly: true }),
      state: AccountStateEnumSchema.meta({ readOnly: true }),
      stripe_customer_id: z.string().meta({ readOnly: true }),
      stripe_payment_method_id: z
        .string()
        .meta({
          description: 'Reflects current default payment method. For reference only. ',
          readOnly: true,
        }),
      task_duration: z.object({}).exactOptional(),
      task_expiry_duration_from_complete_after: z
        .object({})
        .nullable()
        .meta({ description: 'HH:mm:ss' })
        .exactOptional(),
      task_expiry_duration_from_complete_before: z
        .object({})
        .nullable()
        .meta({ description: 'HH:mm:ss' })
        .exactOptional(),
      task_expiry_state: TaskExpiryStateEnumSchema.exactOptional(),
      time_format: TimeFormatEnumSchema.exactOptional(),
      timezone: TimezoneEnumSchema.exactOptional(),
      type: z.xor([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
      url: z.url().meta({ readOnly: true }),
      vatin: z.string().max(20).exactOptional(),
      website: z.string().max(200).exactOptional(),
      workers: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsId = os
  .route({ method: 'PATCH', path: '/accounts/{id}/', tags: ['accounts'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      address: NestedAddressSchema.nullable().exactOptional(),
      assignee_proximity_radius: z.int().min(0).max(2147483647).exactOptional(),
      auto_assign_max_distance: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .nullable()
        .meta({ description: 'How far can a task be auto assigned to a worker in meters?' })
        .exactOptional(),
      auto_assign_max_tasks: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .nullable()
        .meta({ description: 'How many tasks can be auto assigned to a worker?' })
        .exactOptional(),
      auto_assign_optimize: z
        .boolean()
        .meta({ description: 'Check the optimizer results before assignment?' })
        .exactOptional(),
      auto_assign_orders: z.boolean().exactOptional(),
      auto_assign_rotate: z
        .object({})
        .nullable()
        .meta({
          description:
            'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
        })
        .exactOptional(),
      auto_assign_time_before: z.string().nullable().exactOptional(),
      billing_address: z.string().max(200).exactOptional(),
      billing_company: z.string().max(100).exactOptional(),
      billing_country: z.string().max(100).exactOptional(),
      billing_email: z.email().max(254).exactOptional(),
      billing_method: AccountBillingMethodEnumSchema.meta({ readOnly: true }).exactOptional(),
      billing_name: z.string().max(100).exactOptional(),
      billing_phone: z.string().max(20).exactOptional(),
      billing_vatin: z.string().max(20).exactOptional(),
      calendar_task_template: z.string().meta({ readOnly: true }).exactOptional(),
      country_code: z.xor([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
      custom_integration_url: z.url().meta({ readOnly: true }).exactOptional(),
      dashboard_task_template: z.string().meta({ readOnly: true }).exactOptional(),
      dashboard_worker_limit: z.int().meta({ readOnly: true }).exactOptional(),
      date_format: DateFormatEnumSchema.exactOptional(),
      distance_units: DistanceUnitsEnumSchema.exactOptional(),
      email: z.email().max(254).exactOptional(),
      feature_address_autosuggest_provider:
        FeatureAddressAutosuggestProviderEnumSchema.exactOptional(),
      feature_app_task_search: z.boolean().exactOptional(),
      feature_change_task_account: z.boolean().meta({ readOnly: true }).exactOptional(),
      feature_document_signing: z
        .boolean()
        .meta({ description: 'Allow choosing documents to sign.' })
        .exactOptional(),
      feature_geocoding_country_code: CountryCodeEnumSchema.meta({
        description: 'Limit geocoding to the selected country.',
        readOnly: true,
      }).exactOptional(),
      feature_navigation_app_selection: z.boolean().exactOptional(),
      feature_navigation_use_address: z.boolean().exactOptional(),
      feature_show_tutorial: z.boolean().exactOptional(),
      feature_show_unassigned_to_workers: z.boolean().exactOptional(),
      feature_task_accept: z.boolean().exactOptional(),
      feature_task_created_sound: z.boolean().exactOptional(),
      feature_task_reject: z.boolean().exactOptional(),
      feature_tracker_reviews_allowed: z.boolean().exactOptional(),
      language: LanguageEnumSchema.exactOptional(),
      managers: z.url().meta({ readOnly: true }).exactOptional(),
      name: z.string().max(100).exactOptional(),
      notification_emails: z.array(z.email().max(254)).exactOptional(),
      optimization_objective: ObjectiveEnumSchema.meta({
        description: 'Specify the default objective for your optimizationions',
      }).exactOptional(),
      optimize_after_create: z.boolean().exactOptional(),
      owner: z.url().meta({ readOnly: true }).exactOptional(),
      reference_autogenerate: z.boolean().exactOptional(),
      reference_length: z.int().min(-2147483648).max(2147483647).exactOptional(),
      reference_offset: z.int().min(-2147483648).max(2147483647).exactOptional(),
      reference_prefix: z.string().max(50).exactOptional(),
      registry_code: z.string().max(20).exactOptional(),
      review_emails: z.array(z.email().max(254)).exactOptional(),
      route_end_address: NestedAddressSchema.nullable().exactOptional(),
      route_start_address: NestedAddressSchema.nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .meta({ readOnly: true })
        .exactOptional(),
      state: AccountStateEnumSchema.meta({ readOnly: true }).exactOptional(),
      stripe_customer_id: z.string().meta({ readOnly: true }).exactOptional(),
      stripe_payment_method_id: z
        .string()
        .meta({
          description: 'Reflects current default payment method. For reference only. ',
          readOnly: true,
        })
        .exactOptional(),
      task_duration: z.object({}).exactOptional(),
      task_expiry_duration_from_complete_after: z
        .object({})
        .nullable()
        .meta({ description: 'HH:mm:ss' })
        .exactOptional(),
      task_expiry_duration_from_complete_before: z
        .object({})
        .nullable()
        .meta({ description: 'HH:mm:ss' })
        .exactOptional(),
      task_expiry_state: TaskExpiryStateEnumSchema.exactOptional(),
      time_format: TimeFormatEnumSchema.exactOptional(),
      timezone: TimezoneEnumSchema.exactOptional(),
      type: z.xor([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vatin: z.string().max(20).exactOptional(),
      website: z.string().max(200).exactOptional(),
      workers: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdBraintreeCustomer = os
  .route({ method: 'GET', path: '/accounts/{id}/braintree_customer/', tags: ['accounts'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsIdChangeOwner = os
  .route({ method: 'POST', path: '/accounts/{id}/change_owner/', tags: ['accounts'] })
  .input(
    z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional(), owner: z.url() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdManagers = os
  .route({ method: 'GET', path: '/accounts/{id}/managers/', tags: ['accounts'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsIdManagers = os
  .route({ method: 'POST', path: '/accounts/{id}/managers/', tags: ['accounts'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      display_name: z.string().meta({ readOnly: true }),
      email: z.email(),
      first_name: z.string().meta({ readOnly: true }),
      is_on_duty: z.boolean().meta({ readOnly: true }),
      last_name: z.string().meta({ readOnly: true }),
      phone: z.string().meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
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
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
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
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      set_default: z.boolean().default(true).exactOptional(),
      stripe_customer_id: z.string().max(255).exactOptional(),
      stripe_payment_method_id: z
        .string()
        .max(255)
        .meta({ description: 'Reflects current default payment method. For reference only. ' }),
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
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      payment_method_id: z.string().max(100),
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
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      payment_method_id: z.string().max(100),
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
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      stripe_payment_method_id: z
        .string()
        .max(255)
        .meta({ description: 'Reflects current default payment method. For reference only. ' }),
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
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripeGetSetupAttempt = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_get_setup_attempt/',
    tags: ['accounts'],
    description: 'Fetch a single setup intent',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripeGetSetupIntent = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_get_setup_intent/',
    tags: ['accounts'],
    description: 'Fetch a single setup intent',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripePaymentMethods = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_payment_methods/',
    tags: ['accounts'],
    description:
      'Fetch all customer payment methods.\nThis includes all attached payment methods, default method_id',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsIdStripeSetDefaultPaymentMethod = os
  .route({
    method: 'PUT',
    path: '/accounts/{id}/stripe_set_default_payment_method/',
    tags: ['accounts'],
    description: 'Action to set a payment method to default.',
  })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      stripe_payment_method_id: z
        .string()
        .max(255)
        .meta({ description: 'Reflects current default payment method. For reference only. ' }),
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
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdWorkers = os
  .route({ method: 'GET', path: '/accounts/{id}/workers/', tags: ['accounts'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsIdWorkers = os
  .route({ method: 'POST', path: '/accounts/{id}/workers/', tags: ['accounts'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      display_name: z.string().meta({ readOnly: true }),
      email: z.email(),
      first_name: z.string().meta({ readOnly: true }),
      is_on_duty: z.boolean().meta({ readOnly: true }),
      last_name: z.string().meta({ readOnly: true }),
      phone: z.string().meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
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
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

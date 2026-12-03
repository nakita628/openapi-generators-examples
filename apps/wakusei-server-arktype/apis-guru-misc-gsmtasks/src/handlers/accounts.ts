import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsId = os
  .route({ method: 'GET', path: '/accounts/{id}/', tags: ['accounts'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsId = os
  .route({ method: 'PUT', path: '/accounts/{id}/', tags: ['accounts'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      'address?': type(NestedAddressSchema).or('null'),
      'assignee_proximity_radius?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'auto_assign_max_distance?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('How far can a task be auto assigned to a worker in meters?'),
      'auto_assign_max_tasks?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('How many tasks can be auto assigned to a worker?'),
      'auto_assign_optimize?': type('boolean').describe(
        'Check the optimizer results before assignment?',
      ),
      'auto_assign_orders?': type('boolean'),
      'auto_assign_rotate?': type(type({}))
        .or('null')
        .describe(
          'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
        ),
      'auto_assign_time_before?': type('string | null'),
      'billing_address?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'billing_company?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_country?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      billing_method: AccountBillingMethodEnumSchema,
      'billing_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'billing_vatin?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      calendar_task_template: type('string'),
      'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
      custom_integration_url: type('string.url'),
      dashboard_task_template: type('string'),
      dashboard_worker_limit: type('number.integer'),
      'date_format?': DateFormatEnumSchema,
      'distance_units?': DistanceUnitsEnumSchema,
      'email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
      'feature_app_task_search?': type('boolean'),
      feature_change_task_account: type('boolean'),
      'feature_document_signing?': type('boolean').describe('Allow choosing documents to sign.'),
      feature_geocoding_country_code: CountryCodeEnumSchema.describe(
        'Limit geocoding to the selected country.',
      ),
      'feature_navigation_app_selection?': type('boolean'),
      'feature_navigation_use_address?': type('boolean'),
      'feature_show_tutorial?': type('boolean'),
      'feature_show_unassigned_to_workers?': type('boolean'),
      'feature_task_accept?': type('boolean'),
      'feature_task_created_sound?': type('boolean'),
      'feature_task_reject?': type('boolean'),
      'feature_tracker_reviews_allowed?': type('boolean'),
      'language?': LanguageEnumSchema,
      managers: type('string.url'),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'notification_emails?': type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
      ).array(),
      'optimization_objective?': ObjectiveEnumSchema.describe(
        'Specify the default objective for your optimizationions',
      ),
      'optimize_after_create?': type('boolean'),
      owner: type('string.url'),
      'reference_autogenerate?': type('boolean'),
      'reference_length?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reference_offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reference_prefix?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'registry_code?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'review_emails?': type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
      ).array(),
      'route_end_address?': type(NestedAddressSchema).or('null'),
      'route_start_address?': type(NestedAddressSchema).or('null'),
      slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
      state: AccountStateEnumSchema,
      stripe_customer_id: type('string'),
      stripe_payment_method_id: type('string').describe(
        'Reflects current default payment method. For reference only. ',
      ),
      'task_duration?': type({}),
      'task_expiry_duration_from_complete_after?': type(type({})).or('null').describe('HH:mm:ss'),
      'task_expiry_duration_from_complete_before?': type(type({})).or('null').describe('HH:mm:ss'),
      'task_expiry_state?': TaskExpiryStateEnumSchema,
      'time_format?': TimeFormatEnumSchema,
      'timezone?': TimezoneEnumSchema,
      'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
      url: type('string.url'),
      'vatin?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'website?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      workers: type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsId = os
  .route({ method: 'PATCH', path: '/accounts/{id}/', tags: ['accounts'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      'address?': type(NestedAddressSchema).or('null'),
      'assignee_proximity_radius?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'auto_assign_max_distance?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('How far can a task be auto assigned to a worker in meters?'),
      'auto_assign_max_tasks?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('How many tasks can be auto assigned to a worker?'),
      'auto_assign_optimize?': type('boolean').describe(
        'Check the optimizer results before assignment?',
      ),
      'auto_assign_orders?': type('boolean'),
      'auto_assign_rotate?': type(type({}))
        .or('null')
        .describe(
          'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
        ),
      'auto_assign_time_before?': type('string | null'),
      'billing_address?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'billing_company?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_country?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'billing_method?': AccountBillingMethodEnumSchema,
      'billing_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'billing_vatin?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'calendar_task_template?': type('string'),
      'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
      'custom_integration_url?': type('string.url'),
      'dashboard_task_template?': type('string'),
      'dashboard_worker_limit?': type('number.integer'),
      'date_format?': DateFormatEnumSchema,
      'distance_units?': DistanceUnitsEnumSchema,
      'email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
      'feature_app_task_search?': type('boolean'),
      'feature_change_task_account?': type('boolean'),
      'feature_document_signing?': type('boolean').describe('Allow choosing documents to sign.'),
      'feature_geocoding_country_code?': CountryCodeEnumSchema.describe(
        'Limit geocoding to the selected country.',
      ),
      'feature_navigation_app_selection?': type('boolean'),
      'feature_navigation_use_address?': type('boolean'),
      'feature_show_tutorial?': type('boolean'),
      'feature_show_unassigned_to_workers?': type('boolean'),
      'feature_task_accept?': type('boolean'),
      'feature_task_created_sound?': type('boolean'),
      'feature_task_reject?': type('boolean'),
      'feature_tracker_reviews_allowed?': type('boolean'),
      'language?': LanguageEnumSchema,
      'managers?': type('string.url'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'notification_emails?': type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
      ).array(),
      'optimization_objective?': ObjectiveEnumSchema.describe(
        'Specify the default objective for your optimizationions',
      ),
      'optimize_after_create?': type('boolean'),
      'owner?': type('string.url'),
      'reference_autogenerate?': type('boolean'),
      'reference_length?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reference_offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reference_prefix?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'registry_code?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'review_emails?': type(
        type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
      ).array(),
      'route_end_address?': type(NestedAddressSchema).or('null'),
      'route_start_address?': type(NestedAddressSchema).or('null'),
      'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
      'state?': AccountStateEnumSchema,
      'stripe_customer_id?': type('string'),
      'stripe_payment_method_id?': type('string').describe(
        'Reflects current default payment method. For reference only. ',
      ),
      'task_duration?': type({}),
      'task_expiry_duration_from_complete_after?': type(type({})).or('null').describe('HH:mm:ss'),
      'task_expiry_duration_from_complete_before?': type(type({})).or('null').describe('HH:mm:ss'),
      'task_expiry_state?': TaskExpiryStateEnumSchema,
      'time_format?': TimeFormatEnumSchema,
      'timezone?': TimezoneEnumSchema,
      'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
      'url?': type('string.url'),
      'vatin?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'website?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'workers?': type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdBraintreeCustomer = os
  .route({ method: 'GET', path: '/accounts/{id}/braintree_customer/', tags: ['accounts'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsIdChangeOwner = os
  .route({ method: 'POST', path: '/accounts/{id}/change_owner/', tags: ['accounts'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      owner: type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdManagers = os
  .route({ method: 'GET', path: '/accounts/{id}/managers/', tags: ['accounts'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsIdManagers = os
  .route({ method: 'POST', path: '/accounts/{id}/managers/', tags: ['accounts'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      display_name: type('string'),
      email: type('string.email'),
      first_name: type('string'),
      is_on_duty: type('boolean'),
      last_name: type('string'),
      phone: type('string'),
      url: type('string.url'),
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
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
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
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      'set_default?': type('boolean'),
      'stripe_customer_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      stripe_payment_method_id: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Reflects current default payment method. For reference only. '),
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
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      payment_method_id: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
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
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      payment_method_id: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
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
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      stripe_payment_method_id: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Reflects current default payment method. For reference only. '),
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
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripeGetSetupAttempt = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_get_setup_attempt/',
    tags: ['accounts'],
    description: 'Fetch a single setup intent',
  })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripeGetSetupIntent = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_get_setup_intent/',
    tags: ['accounts'],
    description: 'Fetch a single setup intent',
  })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdStripePaymentMethods = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/stripe_payment_methods/',
    tags: ['accounts'],
    description:
      'Fetch all customer payment methods.\nThis includes all attached payment methods, default method_id',
  })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsIdStripeSetDefaultPaymentMethod = os
  .route({
    method: 'PUT',
    path: '/accounts/{id}/stripe_set_default_payment_method/',
    tags: ['accounts'],
    description: 'Action to set a payment method to default.',
  })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      stripe_payment_method_id: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Reflects current default payment method. For reference only. '),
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
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdWorkers = os
  .route({ method: 'GET', path: '/accounts/{id}/workers/', tags: ['accounts'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsIdWorkers = os
  .route({ method: 'POST', path: '/accounts/{id}/workers/', tags: ['accounts'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      display_name: type('string'),
      email: type('string.email'),
      first_name: type('string'),
      is_on_duty: type('boolean'),
      last_name: type('string'),
      phone: type('string'),
      url: type('string.url'),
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
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

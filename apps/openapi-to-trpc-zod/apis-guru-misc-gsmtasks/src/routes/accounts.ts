import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z.int().exactOptional(),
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
    .output(PaginatedAccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdBraintreeCustomer: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdChangeOwner: t.procedure
    .input(
      z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid(), owner: z.url() }),
    )
    .output(AccountOwnerChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdManagers: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(AccountUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdManagers: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        display_name: z.string().meta({ readOnly: true }),
        email: z.email(),
        first_name: z.string().meta({ readOnly: true }),
        is_on_duty: z.boolean().meta({ readOnly: true }),
        last_name: z.string().meta({ readOnly: true }),
        phone: z.string().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(AccountUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsIdManagers: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeAttachPaymentMethod: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        set_default: z.boolean().default(true).exactOptional(),
        stripe_customer_id: z.string().max(255).exactOptional(),
        stripe_payment_method_id: z
          .string()
          .max(255)
          .meta({ description: 'Reflects current default payment method. For reference only. ' }),
      }),
    )
    .output(AccountStripePaymentMethodAttachSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeCreateSetupIntent: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        payment_method_id: z.string().max(100),
      }),
    )
    .output(AccountStripeSetupIntentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdStripeCreateSetupIntent: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        payment_method_id: z.string().max(100),
      }),
    )
    .output(AccountStripeSetupIntentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeDetachPaymentMethod: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        stripe_payment_method_id: z
          .string()
          .max(255)
          .meta({ description: 'Reflects current default payment method. For reference only. ' }),
      }),
    )
    .output(AccountStripePaymentMethodDetachSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetPaymentMethod: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(AccountStripePaymentMethodGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetSetupAttempt: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(AccountStripeSetupAttemptGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeGetSetupIntent: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(AccountStripeSetupIntentGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripePaymentMethods: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(AccountStripePaymentMethodsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsIdStripeSetDefaultPaymentMethod: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        stripe_payment_method_id: z
          .string()
          .max(255)
          .meta({ description: 'Reflects current default payment method. For reference only. ' }),
      }),
    )
    .output(AccountStripePaymentMethodSetDefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdStripeSetupIntents: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(AccountStripeSetupIntentsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdWorkers: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(AccountUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsIdWorkers: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        display_name: z.string().meta({ readOnly: true }),
        email: z.email(),
        first_name: z.string().meta({ readOnly: true }),
        is_on_duty: z.boolean().meta({ readOnly: true }),
        last_name: z.string().meta({ readOnly: true }),
        phone: z.string().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(AccountUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsIdWorkers: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

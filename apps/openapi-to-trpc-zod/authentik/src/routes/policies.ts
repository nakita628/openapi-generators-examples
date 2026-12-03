import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AppEnumSchema,
  CacheSchema,
  CountryCodeEnumSchema,
  DetailedCountrySchema,
  DummyPolicyRequestSchema,
  DummyPolicySchema,
  EventActionsSchema,
  EventMatcherPolicyRequestSchema,
  EventMatcherPolicySchema,
  ExpressionPolicyRequestSchema,
  ExpressionPolicySchema,
  GeoIPPolicyRequestSchema,
  GeoIPPolicySchema,
  ModelEnumSchema,
  PaginatedDummyPolicyListSchema,
  PaginatedEventMatcherPolicyListSchema,
  PaginatedExpressionPolicyListSchema,
  PaginatedGeoIPPolicyListSchema,
  PaginatedPasswordExpiryPolicyListSchema,
  PaginatedPasswordPolicyListSchema,
  PaginatedPolicyBindingListSchema,
  PaginatedPolicyListSchema,
  PaginatedReputationListSchema,
  PaginatedReputationPolicyListSchema,
  PaginatedUniquePasswordPolicyListSchema,
  PasswordExpiryPolicyRequestSchema,
  PasswordExpiryPolicySchema,
  PasswordPolicyRequestSchema,
  PasswordPolicySchema,
  PolicyBindingRequestSchema,
  PolicyBindingSchema,
  PolicySchema,
  PolicyTestResultSchema,
  ReputationPolicyRequestSchema,
  ReputationPolicySchema,
  ReputationSchema,
  TypeCreateSchema,
  UniquePasswordPolicyRequestSchema,
  UniquePasswordPolicySchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPoliciesAll: t.procedure
    .input(
      z.object({
        bindings__isnull: z.boolean().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        promptstage__isnull: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAllPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAllPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAllPolicyUuidTest: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        user: z.int(),
        context: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(PolicyTestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAllPolicyUuidUsedBy: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAllCacheClear: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPoliciesAllCacheInfo: t.procedure.output(CacheSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPoliciesAllTypes: t.procedure.output(z.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPoliciesBindings: t.procedure
    .input(
      z.object({
        enabled: z.boolean().exactOptional(),
        order: z.int().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        policy: z.uuid().exactOptional(),
        policy__isnull: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        target: z.uuid().exactOptional(),
        target_in: z.array(z.uuid()).exactOptional(),
        timeout: z.int().exactOptional(),
      }),
    )
    .output(PaginatedPolicyBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesBindings: t.procedure
    .input(PolicyBindingRequestSchema)
    .output(PolicyBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesBindingsPolicyBindingUuid: t.procedure
    .input(z.object({ policy_binding_uuid: z.uuid() }))
    .output(PolicyBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesBindingsPolicyBindingUuid: t.procedure
    .input(
      z.object({
        policy_binding_uuid: z.uuid(),
        policy: z.uuid().nullable().exactOptional(),
        group: z.uuid().nullable().exactOptional(),
        user: z.int().nullable().exactOptional(),
        target: z.uuid(),
        negate: z
          .boolean()
          .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        dry_run: z
          .boolean()
          .meta({ description: 'Execute the policy but ignore its result.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647),
        timeout: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Timeout after which Policy execution is terminated.' })
          .exactOptional(),
        failure_result: z
          .boolean()
          .meta({ description: 'Result if the Policy execution fails.' })
          .exactOptional(),
      }),
    )
    .output(PolicyBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesBindingsPolicyBindingUuid: t.procedure
    .input(z.object({ policy_binding_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesBindingsPolicyBindingUuid: t.procedure
    .input(
      z.object({
        policy_binding_uuid: z.uuid(),
        policy: z.uuid().nullable().exactOptional(),
        group: z.uuid().nullable().exactOptional(),
        user: z.int().nullable().exactOptional(),
        target: z.uuid().exactOptional(),
        negate: z
          .boolean()
          .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        dry_run: z
          .boolean()
          .meta({ description: 'Execute the policy but ignore its result.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647).exactOptional(),
        timeout: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Timeout after which Policy execution is terminated.' })
          .exactOptional(),
        failure_result: z
          .boolean()
          .meta({ description: 'Result if the Policy execution fails.' })
          .exactOptional(),
      }),
    )
    .output(PolicyBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesBindingsPolicyBindingUuidUsedBy: t.procedure
    .input(z.object({ policy_binding_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesDummy: t.procedure
    .input(
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.boolean().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        result: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        wait_max: z.int().exactOptional(),
        wait_min: z.int().exactOptional(),
      }),
    )
    .output(PaginatedDummyPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesDummy: t.procedure
    .input(DummyPolicyRequestSchema)
    .output(DummyPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesDummyPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(DummyPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesDummyPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        result: z.boolean().exactOptional(),
        wait_min: z.int().min(-2147483648).max(2147483647).exactOptional(),
        wait_max: z.int().min(-2147483648).max(2147483647).exactOptional(),
      }),
    )
    .output(DummyPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesDummyPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesDummyPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        result: z.boolean().exactOptional(),
        wait_min: z.int().min(-2147483648).max(2147483647).exactOptional(),
        wait_max: z.int().min(-2147483648).max(2147483647).exactOptional(),
      }),
    )
    .output(DummyPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesDummyPolicyUuidUsedBy: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesEventMatcher: t.procedure
    .input(
      z.object({
        action: EventActionsSchema.nullable()
          .meta({
            description:
              'Match created events with this action type. When left empty, all action types will be matched.\n\n',
          })
          .exactOptional(),
        app: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.boolean().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        model: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        query: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEventMatcherPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesEventMatcher: t.procedure
    .input(EventMatcherPolicyRequestSchema)
    .output(EventMatcherPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesEventMatcherPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(EventMatcherPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesEventMatcherPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        action: EventActionsSchema.nullable()
          .meta({
            description:
              'Match created events with this action type. When left empty, all action types will be matched.',
          })
          .exactOptional(),
        client_ip: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
          })
          .exactOptional(),
        app: AppEnumSchema.nullable()
          .meta({
            description:
              'Match events created by selected application. When left empty, all applications are matched.',
          })
          .exactOptional(),
        model: ModelEnumSchema.nullable()
          .meta({
            description:
              "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
          })
          .exactOptional(),
        query: z.string().min(1).nullable().exactOptional(),
      }),
    )
    .output(EventMatcherPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesEventMatcherPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesEventMatcherPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        action: EventActionsSchema.nullable()
          .meta({
            description:
              'Match created events with this action type. When left empty, all action types will be matched.',
          })
          .exactOptional(),
        client_ip: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
          })
          .exactOptional(),
        app: AppEnumSchema.nullable()
          .meta({
            description:
              'Match events created by selected application. When left empty, all applications are matched.',
          })
          .exactOptional(),
        model: ModelEnumSchema.nullable()
          .meta({
            description:
              "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
          })
          .exactOptional(),
        query: z.string().min(1).nullable().exactOptional(),
      }),
    )
    .output(EventMatcherPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesEventMatcherPolicyUuidUsedBy: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesExpression: t.procedure
    .input(
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.boolean().exactOptional(),
        expression: z.string().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedExpressionPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesExpression: t.procedure
    .input(ExpressionPolicyRequestSchema)
    .output(ExpressionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesExpressionPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(ExpressionPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesExpressionPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        expression: z.string().min(1),
      }),
    )
    .output(ExpressionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesExpressionPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesExpressionPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(ExpressionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesExpressionPolicyUuidUsedBy: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoip: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGeoIPPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesGeoip: t.procedure
    .input(GeoIPPolicyRequestSchema)
    .output(GeoIPPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoipPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(GeoIPPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesGeoipPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        asns: z.array(z.int().min(-2147483648).max(2147483647)).exactOptional(),
        countries: z.array(CountryCodeEnumSchema).max(249),
        check_history_distance: z.boolean().exactOptional(),
        history_max_distance_km: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(9223372036854775808n))
          .exactOptional(),
        distance_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
        history_login_count: z.int().min(0).max(2147483647).exactOptional(),
        check_impossible_travel: z.boolean().exactOptional(),
        impossible_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
      }),
    )
    .output(GeoIPPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesGeoipPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesGeoipPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        asns: z.array(z.int().min(-2147483648).max(2147483647)).exactOptional(),
        countries: z.array(CountryCodeEnumSchema).max(249).exactOptional(),
        check_history_distance: z.boolean().exactOptional(),
        history_max_distance_km: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(9223372036854775808n))
          .exactOptional(),
        distance_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
        history_login_count: z.int().min(0).max(2147483647).exactOptional(),
        check_impossible_travel: z.boolean().exactOptional(),
        impossible_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
      }),
    )
    .output(GeoIPPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoipPolicyUuidUsedBy: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoipIso3166: t.procedure.output(z.array(DetailedCountrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPoliciesPassword: t.procedure
    .input(
      z.object({
        amount_digits: z.int().exactOptional(),
        amount_lowercase: z.int().exactOptional(),
        amount_symbols: z.int().exactOptional(),
        amount_uppercase: z.int().exactOptional(),
        check_have_i_been_pwned: z.boolean().exactOptional(),
        check_static_rules: z.boolean().exactOptional(),
        check_zxcvbn: z.boolean().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        error_message: z.string().exactOptional(),
        execution_logging: z.boolean().exactOptional(),
        hibp_allowed_count: z.int().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        length_min: z.int().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        password_field: z.string().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        symbol_charset: z.string().exactOptional(),
        zxcvbn_score_threshold: z.int().exactOptional(),
      }),
    )
    .output(PaginatedPasswordPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPassword: t.procedure
    .input(PasswordPolicyRequestSchema)
    .output(PasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(PasswordPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesPasswordPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        password_field: z
          .string()
          .min(1)
          .meta({
            description: 'Field key to check, field keys defined in Prompt stages are available.',
          })
          .exactOptional(),
        amount_digits: z.int().min(0).max(2147483647).exactOptional(),
        amount_uppercase: z.int().min(0).max(2147483647).exactOptional(),
        amount_lowercase: z.int().min(0).max(2147483647).exactOptional(),
        amount_symbols: z.int().min(0).max(2147483647).exactOptional(),
        length_min: z.int().min(0).max(2147483647).exactOptional(),
        symbol_charset: z.string().min(1).exactOptional(),
        error_message: z.string().exactOptional(),
        check_static_rules: z.boolean().exactOptional(),
        check_have_i_been_pwned: z.boolean().exactOptional(),
        check_zxcvbn: z.boolean().exactOptional(),
        hibp_allowed_count: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description: 'How many times the password hash is allowed to be on haveibeenpwned',
          })
          .exactOptional(),
        zxcvbn_score_threshold: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'If the zxcvbn score is equal or less than this value, the policy will fail.',
          })
          .exactOptional(),
      }),
    )
    .output(PasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPasswordPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPasswordPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        password_field: z
          .string()
          .min(1)
          .meta({
            description: 'Field key to check, field keys defined in Prompt stages are available.',
          })
          .exactOptional(),
        amount_digits: z.int().min(0).max(2147483647).exactOptional(),
        amount_uppercase: z.int().min(0).max(2147483647).exactOptional(),
        amount_lowercase: z.int().min(0).max(2147483647).exactOptional(),
        amount_symbols: z.int().min(0).max(2147483647).exactOptional(),
        length_min: z.int().min(0).max(2147483647).exactOptional(),
        symbol_charset: z.string().min(1).exactOptional(),
        error_message: z.string().exactOptional(),
        check_static_rules: z.boolean().exactOptional(),
        check_have_i_been_pwned: z.boolean().exactOptional(),
        check_zxcvbn: z.boolean().exactOptional(),
        hibp_allowed_count: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description: 'How many times the password hash is allowed to be on haveibeenpwned',
          })
          .exactOptional(),
        zxcvbn_score_threshold: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'If the zxcvbn score is equal or less than this value, the policy will fail.',
          })
          .exactOptional(),
      }),
    )
    .output(PasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordPolicyUuidUsedBy: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordExpiry: t.procedure
    .input(
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        days: z.int().exactOptional(),
        deny_only: z.boolean().exactOptional(),
        execution_logging: z.boolean().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPasswordExpiryPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPasswordExpiry: t.procedure
    .input(PasswordExpiryPolicyRequestSchema)
    .output(PasswordExpiryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(PasswordExpiryPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        days: z.int().min(-2147483648).max(2147483647),
        deny_only: z.boolean().exactOptional(),
      }),
    )
    .output(PasswordExpiryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        days: z.int().min(-2147483648).max(2147483647).exactOptional(),
        deny_only: z.boolean().exactOptional(),
      }),
    )
    .output(PasswordExpiryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordExpiryPolicyUuidUsedBy: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputation: t.procedure
    .input(
      z.object({
        check_ip: z.boolean().exactOptional(),
        check_username: z.boolean().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.boolean().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        threshold: z.int().exactOptional(),
      }),
    )
    .output(PaginatedReputationPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesReputation: t.procedure
    .input(ReputationPolicyRequestSchema)
    .output(ReputationPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(ReputationPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesReputationPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        check_ip: z.boolean().exactOptional(),
        check_username: z.boolean().exactOptional(),
        threshold: z.int().min(-2147483648).max(2147483647).exactOptional(),
      }),
    )
    .output(ReputationPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesReputationPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesReputationPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        check_ip: z.boolean().exactOptional(),
        check_username: z.boolean().exactOptional(),
        threshold: z.int().min(-2147483648).max(2147483647).exactOptional(),
      }),
    )
    .output(ReputationPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationPolicyUuidUsedBy: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationScores: t.procedure
    .input(
      z.object({
        identifier: z.string().exactOptional(),
        identifier_in: z.array(z.string()).exactOptional(),
        ip: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        score: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedReputationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationScoresReputationUuid: t.procedure
    .input(z.object({ reputation_uuid: z.uuid() }))
    .output(ReputationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesReputationScoresReputationUuid: t.procedure
    .input(z.object({ reputation_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationScoresReputationUuidUsedBy: t.procedure
    .input(z.object({ reputation_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesUniquePassword: t.procedure
    .input(
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.boolean().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        num_historical_passwords: z.int().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        password_field: z.string().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedUniquePasswordPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesUniquePassword: t.procedure
    .input(UniquePasswordPolicyRequestSchema)
    .output(UniquePasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesUniquePasswordPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(UniquePasswordPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesUniquePasswordPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        password_field: z
          .string()
          .min(1)
          .meta({
            description: 'Field key to check, field keys defined in Prompt stages are available.',
          })
          .exactOptional(),
        num_historical_passwords: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Number of passwords to check against.' })
          .exactOptional(),
      }),
    )
    .output(UniquePasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesUniquePasswordPolicyUuid: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesUniquePasswordPolicyUuid: t.procedure
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        password_field: z
          .string()
          .min(1)
          .meta({
            description: 'Field key to check, field keys defined in Prompt stages are available.',
          })
          .exactOptional(),
        num_historical_passwords: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Number of passwords to check against.' })
          .exactOptional(),
      }),
    )
    .output(UniquePasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesUniquePasswordPolicyUuidUsedBy: t.procedure
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

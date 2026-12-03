import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bindings__isnull: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          promptstage__isnull: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAllPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAllPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAllPolicyUuidTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          user: Schema.Number.check(Schema.isInt()),
          context: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyTestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAllPolicyUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAllCacheClear: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPoliciesAllCacheInfo: t.procedure.output(Schema.toStandardSchemaV1(CacheSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPoliciesAllTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TypeCreateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesBindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          policy: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          policy__isnull: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          target_in: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPolicyBindingListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesBindings: t.procedure
    .input(Schema.toStandardSchemaV1(PolicyBindingRequestSchema))
    .output(Schema.toStandardSchemaV1(PolicyBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesBindingsPolicyBindingUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyBindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesBindingsPolicyBindingUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_binding_uuid: Schema.String.check(Schema.isUUID()),
          policy: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          group: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          user: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          target: Schema.String.check(Schema.isUUID()),
          negate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Negates the outcome of the policy. Messages are unaffected.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Execute the policy but ignore its result.' }),
          ),
          order: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-2147483648),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Timeout after which Policy execution is terminated.' }),
          ),
          failure_result: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Result if the Policy execution fails.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesBindingsPolicyBindingUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesBindingsPolicyBindingUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_binding_uuid: Schema.String.check(Schema.isUUID()),
          policy: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          group: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          user: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          target: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          negate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Negates the outcome of the policy. Messages are unaffected.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Execute the policy but ignore its result.' }),
          ),
          order: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Timeout after which Policy execution is terminated.' }),
          ),
          failure_result: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Result if the Policy execution fails.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesBindingsPolicyBindingUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesDummy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          execution_logging: Schema.optionalKey(Schema.Boolean),
          last_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          policy_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          result: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          wait_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          wait_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDummyPolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesDummy: t.procedure
    .input(Schema.toStandardSchemaV1(DummyPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DummyPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesDummyPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DummyPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesDummyPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          result: Schema.optionalKey(Schema.Boolean),
          wait_min: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          wait_max: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DummyPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesDummyPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesDummyPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          result: Schema.optionalKey(Schema.Boolean),
          wait_min: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          wait_max: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DummyPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesDummyPolicyUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesEventMatcher: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.NullOr(EventActionsSchema).annotate({
              description:
                'Match created events with this action type. When left empty, all action types will be matched.\n\n',
            }),
          ),
          app: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          execution_logging: Schema.optionalKey(Schema.Boolean),
          last_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          model: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          policy_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          query: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedEventMatcherPolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesEventMatcher: t.procedure
    .input(Schema.toStandardSchemaV1(EventMatcherPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(EventMatcherPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesEventMatcherPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventMatcherPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesEventMatcherPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          action: Schema.optionalKey(
            Schema.NullOr(EventActionsSchema).annotate({
              description:
                'Match created events with this action type. When left empty, all action types will be matched.',
            }),
          ),
          client_ip: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
            }),
          ),
          app: Schema.optionalKey(
            Schema.NullOr(AppEnumSchema).annotate({
              description:
                'Match events created by selected application. When left empty, all applications are matched.',
            }),
          ),
          model: Schema.optionalKey(
            Schema.NullOr(ModelEnumSchema).annotate({
              description:
                "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
            }),
          ),
          query: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventMatcherPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesEventMatcherPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesEventMatcherPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          action: Schema.optionalKey(
            Schema.NullOr(EventActionsSchema).annotate({
              description:
                'Match created events with this action type. When left empty, all action types will be matched.',
            }),
          ),
          client_ip: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
            }),
          ),
          app: Schema.optionalKey(
            Schema.NullOr(AppEnumSchema).annotate({
              description:
                'Match events created by selected application. When left empty, all applications are matched.',
            }),
          ),
          model: Schema.optionalKey(
            Schema.NullOr(ModelEnumSchema).annotate({
              description:
                "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
            }),
          ),
          query: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventMatcherPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesEventMatcherPolicyUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesExpression: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          execution_logging: Schema.optionalKey(Schema.Boolean),
          expression: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          policy_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedExpressionPolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesExpression: t.procedure
    .input(Schema.toStandardSchemaV1(ExpressionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(ExpressionPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesExpressionPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpressionPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesExpressionPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          expression: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpressionPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesExpressionPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesExpressionPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          expression: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpressionPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesExpressionPolicyUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGeoIPPolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesGeoip: t.procedure
    .input(Schema.toStandardSchemaV1(GeoIPPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GeoIPPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoipPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeoIPPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesGeoipPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          asns: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          countries: Schema.Array(CountryCodeEnumSchema).check(Schema.isMaxLength(249)),
          check_history_distance: Schema.optionalKey(Schema.Boolean),
          history_max_distance_km: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
                Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
              ),
          ),
          distance_tolerance_km: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          history_login_count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          check_impossible_travel: Schema.optionalKey(Schema.Boolean),
          impossible_tolerance_km: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeoIPPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesGeoipPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesGeoipPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          asns: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          countries: Schema.optionalKey(
            Schema.Array(CountryCodeEnumSchema).check(Schema.isMaxLength(249)),
          ),
          check_history_distance: Schema.optionalKey(Schema.Boolean),
          history_max_distance_km: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
                Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
              ),
          ),
          distance_tolerance_km: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          history_login_count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          check_impossible_travel: Schema.optionalKey(Schema.Boolean),
          impossible_tolerance_km: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeoIPPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoipPolicyUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoipIso3166: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DetailedCountrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount_digits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          amount_lowercase: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          amount_symbols: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          amount_uppercase: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          check_have_i_been_pwned: Schema.optionalKey(Schema.Boolean),
          check_static_rules: Schema.optionalKey(Schema.Boolean),
          check_zxcvbn: Schema.optionalKey(Schema.Boolean),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          error_message: Schema.optionalKey(Schema.String),
          execution_logging: Schema.optionalKey(Schema.Boolean),
          hibp_allowed_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          last_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          length_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          password_field: Schema.optionalKey(Schema.String),
          policy_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
          symbol_charset: Schema.optionalKey(Schema.String),
          zxcvbn_score_threshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPasswordPolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPassword: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PasswordPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesPasswordPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          password_field: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Field key to check, field keys defined in Prompt stages are available.',
            }),
          ),
          amount_digits: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          amount_uppercase: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          amount_lowercase: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          amount_symbols: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          length_min: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          symbol_charset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          error_message: Schema.optionalKey(Schema.String),
          check_static_rules: Schema.optionalKey(Schema.Boolean),
          check_have_i_been_pwned: Schema.optionalKey(Schema.Boolean),
          check_zxcvbn: Schema.optionalKey(Schema.Boolean),
          hibp_allowed_count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description: 'How many times the password hash is allowed to be on haveibeenpwned',
            }),
          ),
          zxcvbn_score_threshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                'If the zxcvbn score is equal or less than this value, the policy will fail.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPasswordPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPasswordPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          password_field: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Field key to check, field keys defined in Prompt stages are available.',
            }),
          ),
          amount_digits: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          amount_uppercase: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          amount_lowercase: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          amount_symbols: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          length_min: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          symbol_charset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          error_message: Schema.optionalKey(Schema.String),
          check_static_rules: Schema.optionalKey(Schema.Boolean),
          check_have_i_been_pwned: Schema.optionalKey(Schema.Boolean),
          check_zxcvbn: Schema.optionalKey(Schema.Boolean),
          hibp_allowed_count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description: 'How many times the password hash is allowed to be on haveibeenpwned',
            }),
          ),
          zxcvbn_score_threshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                'If the zxcvbn score is equal or less than this value, the policy will fail.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordPolicyUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordExpiry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          deny_only: Schema.optionalKey(Schema.Boolean),
          execution_logging: Schema.optionalKey(Schema.Boolean),
          last_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          policy_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPasswordExpiryPolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPasswordExpiry: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordExpiryPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PasswordExpiryPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordExpiryPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          days: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-2147483648),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          deny_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordExpiryPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          days: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          deny_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordExpiryPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordExpiryPolicyUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_ip: Schema.optionalKey(Schema.Boolean),
          check_username: Schema.optionalKey(Schema.Boolean),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          execution_logging: Schema.optionalKey(Schema.Boolean),
          last_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          policy_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
          threshold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedReputationPolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesReputation: t.procedure
    .input(Schema.toStandardSchemaV1(ReputationPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(ReputationPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReputationPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesReputationPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          check_ip: Schema.optionalKey(Schema.Boolean),
          check_username: Schema.optionalKey(Schema.Boolean),
          threshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReputationPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesReputationPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesReputationPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          check_ip: Schema.optionalKey(Schema.Boolean),
          check_username: Schema.optionalKey(Schema.Boolean),
          threshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReputationPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationPolicyUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.optionalKey(Schema.String),
          identifier_in: Schema.optionalKey(Schema.Array(Schema.String)),
          ip: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedReputationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationScoresReputationUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reputation_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReputationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesReputationScoresReputationUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reputation_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationScoresReputationUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reputation_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesUniquePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          execution_logging: Schema.optionalKey(Schema.Boolean),
          last_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          num_historical_passwords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          password_field: Schema.optionalKey(Schema.String),
          policy_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUniquePasswordPolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesUniquePassword: t.procedure
    .input(Schema.toStandardSchemaV1(UniquePasswordPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(UniquePasswordPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesUniquePasswordPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UniquePasswordPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesUniquePasswordPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          password_field: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Field key to check, field keys defined in Prompt stages are available.',
            }),
          ),
          num_historical_passwords: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Number of passwords to check against.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UniquePasswordPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesUniquePasswordPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesUniquePasswordPolicyUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          execution_logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
            }),
          ),
          password_field: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Field key to check, field keys defined in Prompt stages are available.',
            }),
          ),
          num_historical_passwords: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Number of passwords to check against.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UniquePasswordPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesUniquePasswordPolicyUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ActivityBasisEnumSchema,
  ContentTypeEnumSchema,
  LifecycleIterationRequestSchema,
  LifecycleIterationSchema,
  LifecycleRuleRequestSchema,
  LifecycleRuleSchema,
  OffboardingActionEnumSchema,
  OffboardingStatusEnumSchema,
  PaginatedLifecycleIterationListSchema,
  PaginatedLifecycleRuleListSchema,
  PaginatedUserExpirationRuleListSchema,
  PaginatedUserOffboardingListSchema,
  PolicyEngineModeSchema,
  ReviewRequestSchema,
  ReviewSchema,
  UsedBySchema,
  UserExpirationRulePreviewSchema,
  UserExpirationRuleRequestSchema,
  UserExpirationRuleSchema,
  UserOffboardingRequestSchema,
  UserOffboardingSchema,
  UserTypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const lifecycleRouter = t.router({
  postLifecycleIterations: t.procedure
    .input(Schema.toStandardSchemaV1(LifecycleIterationRequestSchema))
    .output(Schema.toStandardSchemaV1(LifecycleIterationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleIterationsLatestContentTypeObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_type: Schema.String.check(Schema.isPattern(/^[^\/]+$/)),
          object_id: Schema.String.check(Schema.isPattern(/^[^\/]+$/)),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          user_is_reviewer: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LifecycleIterationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleIterationsOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          user_is_reviewer: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedLifecycleIterationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleReviews: t.procedure
    .input(Schema.toStandardSchemaV1(ReviewRequestSchema))
    .output(Schema.toStandardSchemaV1(ReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_type__model: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedLifecycleRuleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleRules: t.procedure
    .input(Schema.toStandardSchemaV1(LifecycleRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(LifecycleRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleRulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(LifecycleRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLifecycleRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          content_type: ContentTypeEnumSchema,
          object_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          grace_period: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          reviewer_groups: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          min_reviewers: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
          min_reviewers_is_per_group: Schema.optionalKey(Schema.Boolean),
          reviewers: Schema.Array(Schema.String.check(Schema.isUUID())),
          notification_transports: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LifecycleRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleRulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLifecycleRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          content_type: Schema.optionalKey(ContentTypeEnumSchema),
          object_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          grace_period: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          reviewer_groups: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          min_reviewers: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
          min_reviewers_is_per_group: Schema.optionalKey(Schema.Boolean),
          reviewers: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          notification_transports: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LifecycleRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(OffboardingActionEnumSchema),
          enabled: Schema.optionalKey(Schema.Boolean),
          group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserExpirationRuleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleUserExpirationRules: t.procedure
    .input(Schema.toStandardSchemaV1(UserExpirationRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(UserExpirationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(UserExpirationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLifecycleUserExpirationRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          pk: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          activity_basis: Schema.optionalKey(
            ActivityBasisEnumSchema.annotate({
              description: 'Measure inactivity from the last login or successful user activity.',
            }),
          ),
          group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
            }),
          ),
          user_types: Schema.optionalKey(
            Schema.Array(UserTypeEnumSchema).annotate({
              description:
                'Only expire users of these types. Service accounts are excluded by default.',
            }),
          ),
          inactivity_duration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'How long a user may be inactive before they are expired.' }),
          ),
          action: Schema.optionalKey(OffboardingActionEnumSchema),
          revoke_sessions: Schema.optionalKey(Schema.Boolean),
          revoke_tokens: Schema.optionalKey(Schema.Boolean),
          warn_before: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
            }),
          ),
          notification_transports: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
            }),
          ),
          exclude_superusers: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Never expire members of a superuser group.' }),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserExpirationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleUserExpirationRulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLifecycleUserExpirationRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          pk: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          activity_basis: Schema.optionalKey(
            ActivityBasisEnumSchema.annotate({
              description: 'Measure inactivity from the last login or successful user activity.',
            }),
          ),
          group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
            }),
          ),
          user_types: Schema.optionalKey(
            Schema.Array(UserTypeEnumSchema).annotate({
              description:
                'Only expire users of these types. Service accounts are excluded by default.',
            }),
          ),
          inactivity_duration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'How long a user may be inactive before they are expired.' }),
          ),
          action: Schema.optionalKey(OffboardingActionEnumSchema),
          revoke_sessions: Schema.optionalKey(Schema.Boolean),
          revoke_tokens: Schema.optionalKey(Schema.Boolean),
          warn_before: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
            }),
          ),
          notification_transports: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
            }),
          ),
          exclude_superusers: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Never expire members of a superuser group.' }),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserExpirationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesIdPreview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(UserExpirationRulePreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleUserExpirationRulesIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          pk: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          activity_basis: Schema.optionalKey(
            ActivityBasisEnumSchema.annotate({
              description: 'Measure inactivity from the last login or successful user activity.',
            }),
          ),
          group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
            }),
          ),
          user_types: Schema.optionalKey(
            Schema.Array(UserTypeEnumSchema).annotate({
              description:
                'Only expire users of these types. Service accounts are excluded by default.',
            }),
          ),
          inactivity_duration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'How long a user may be inactive before they are expired.' }),
          ),
          action: Schema.optionalKey(OffboardingActionEnumSchema),
          revoke_sessions: Schema.optionalKey(Schema.Boolean),
          revoke_tokens: Schema.optionalKey(Schema.Boolean),
          warn_before: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
            }),
          ),
          notification_transports: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
            }),
          ),
          exclude_superusers: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Never expire members of a superuser group.' }),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserExpirationRulePreviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserOffboarding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(OffboardingActionEnumSchema),
          generated: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rule: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          rule__isnull: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(OffboardingStatusEnumSchema),
          user__uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserOffboardingListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleUserOffboarding: t.procedure
    .input(Schema.toStandardSchemaV1(UserOffboardingRequestSchema))
    .output(Schema.toStandardSchemaV1(UserOffboardingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserOffboardingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(UserOffboardingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleUserOffboardingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

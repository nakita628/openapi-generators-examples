import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(LifecycleIterationRequestSchema)
    .output(LifecycleIterationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleIterationsLatestContentTypeObjectId: t.procedure
    .input(
      v.object({
        content_type: v.pipe(v.string(), v.regex(/^[^\/]+$/)),
        object_id: v.pipe(v.string(), v.regex(/^[^\/]+$/)),
        ordering: v.optional(v.string()),
        search: v.optional(v.string()),
        user_is_reviewer: v.optional(v.boolean()),
      }),
    )
    .output(v.array(LifecycleIterationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleIterationsOpen: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          user_is_reviewer: v.boolean(),
        }),
      ),
    )
    .output(PaginatedLifecycleIterationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleReviews: t.procedure
    .input(ReviewRequestSchema)
    .output(ReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleRules: t.procedure
    .input(
      v.partial(
        v.object({
          content_type__model: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
    )
    .output(PaginatedLifecycleRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleRules: t.procedure
    .input(LifecycleRuleRequestSchema)
    .output(LifecycleRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleRulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LifecycleRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLifecycleRulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        content_type: ContentTypeEnumSchema,
        object_id: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
        interval: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        grace_period: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        reviewer_groups: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        min_reviewers: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        ),
        min_reviewers_is_per_group: v.optional(v.boolean()),
        reviewers: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        notification_transports: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
            ),
          ),
        ),
      }),
    )
    .output(LifecycleRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleRulesId: t.procedure
    .input(
      v.object({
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
  patchLifecycleRulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        content_type: v.optional(ContentTypeEnumSchema),
        object_id: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
        interval: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        grace_period: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        reviewer_groups: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        min_reviewers: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        ),
        min_reviewers_is_per_group: v.optional(v.boolean()),
        reviewers: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        notification_transports: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
            ),
          ),
        ),
      }),
    )
    .output(LifecycleRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRules: t.procedure
    .input(
      v.partial(
        v.object({
          action: OffboardingActionEnumSchema,
          enabled: v.boolean(),
          group: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          search: v.string(),
        }),
      ),
    )
    .output(PaginatedUserExpirationRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleUserExpirationRules: t.procedure
    .input(UserExpirationRuleRequestSchema)
    .output(UserExpirationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(UserExpirationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLifecycleUserExpirationRulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pk: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        enabled: v.optional(v.boolean()),
        activity_basis: v.optional(
          v.pipe(
            ActivityBasisEnumSchema,
            v.description('Measure inactivity from the last login or successful user activity.'),
          ),
        ),
        group: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
            ),
          ),
        ),
        user_types: v.optional(
          v.pipe(
            v.array(UserTypeEnumSchema),
            v.description(
              'Only expire users of these types. Service accounts are excluded by default.',
            ),
          ),
        ),
        inactivity_duration: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('How long a user may be inactive before they are expired.'),
          ),
        ),
        action: v.optional(OffboardingActionEnumSchema),
        revoke_sessions: v.optional(v.boolean()),
        revoke_tokens: v.optional(v.boolean()),
        warn_before: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
            ),
          ),
        ),
        notification_transports: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
            ),
          ),
        ),
        exclude_superusers: v.optional(
          v.pipe(v.boolean(), v.description('Never expire members of a superuser group.')),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
      }),
    )
    .output(UserExpirationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleUserExpirationRulesId: t.procedure
    .input(
      v.object({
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
  patchLifecycleUserExpirationRulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pk: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        enabled: v.optional(v.boolean()),
        activity_basis: v.optional(
          v.pipe(
            ActivityBasisEnumSchema,
            v.description('Measure inactivity from the last login or successful user activity.'),
          ),
        ),
        group: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
            ),
          ),
        ),
        user_types: v.optional(
          v.pipe(
            v.array(UserTypeEnumSchema),
            v.description(
              'Only expire users of these types. Service accounts are excluded by default.',
            ),
          ),
        ),
        inactivity_duration: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('How long a user may be inactive before they are expired.'),
          ),
        ),
        action: v.optional(OffboardingActionEnumSchema),
        revoke_sessions: v.optional(v.boolean()),
        revoke_tokens: v.optional(v.boolean()),
        warn_before: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
            ),
          ),
        ),
        notification_transports: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
            ),
          ),
        ),
        exclude_superusers: v.optional(
          v.pipe(v.boolean(), v.description('Never expire members of a superuser group.')),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
      }),
    )
    .output(UserExpirationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesIdPreview: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(UserExpirationRulePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleUserExpirationRulesIdPreview: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pk: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        enabled: v.optional(v.boolean()),
        activity_basis: v.optional(
          v.pipe(
            ActivityBasisEnumSchema,
            v.description('Measure inactivity from the last login or successful user activity.'),
          ),
        ),
        group: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
            ),
          ),
        ),
        user_types: v.optional(
          v.pipe(
            v.array(UserTypeEnumSchema),
            v.description(
              'Only expire users of these types. Service accounts are excluded by default.',
            ),
          ),
        ),
        inactivity_duration: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('How long a user may be inactive before they are expired.'),
          ),
        ),
        action: v.optional(OffboardingActionEnumSchema),
        revoke_sessions: v.optional(v.boolean()),
        revoke_tokens: v.optional(v.boolean()),
        warn_before: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
            ),
          ),
        ),
        notification_transports: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
            ),
          ),
        ),
        exclude_superusers: v.optional(
          v.pipe(v.boolean(), v.description('Never expire members of a superuser group.')),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
      }),
    )
    .output(UserExpirationRulePreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesIdUsedBy: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserOffboarding: t.procedure
    .input(
      v.partial(
        v.object({
          action: OffboardingActionEnumSchema,
          generated: v.boolean(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          rule: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          rule__isnull: v.boolean(),
          search: v.string(),
          status: OffboardingStatusEnumSchema,
          user__uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    )
    .output(PaginatedUserOffboardingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleUserOffboarding: t.procedure
    .input(UserOffboardingRequestSchema)
    .output(UserOffboardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserOffboardingId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(UserOffboardingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleUserOffboardingId: t.procedure
    .input(
      v.object({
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

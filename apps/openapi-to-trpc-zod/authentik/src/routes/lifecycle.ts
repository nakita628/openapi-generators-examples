import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        content_type: z.string().regex(/^[^\/]+$/),
        object_id: z.string().regex(/^[^\/]+$/),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        user_is_reviewer: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(LifecycleIterationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleIterationsOpen: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        user_is_reviewer: z.boolean().exactOptional(),
      }),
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
      z.object({
        content_type__model: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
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
    .input(z.object({ id: z.uuid() }))
    .output(LifecycleRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLifecycleRulesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1),
        content_type: ContentTypeEnumSchema,
        object_id: z.string().min(1).nullable().exactOptional(),
        interval: z.string().min(1).exactOptional(),
        grace_period: z.string().min(1).exactOptional(),
        reviewer_groups: z.array(z.uuid()).exactOptional(),
        min_reviewers: z.int().min(0).max(32767).exactOptional(),
        min_reviewers_is_per_group: z.boolean().exactOptional(),
        reviewers: z.array(z.uuid()),
        notification_transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
      }),
    )
    .output(LifecycleRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleRulesId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchLifecycleRulesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).exactOptional(),
        content_type: ContentTypeEnumSchema.exactOptional(),
        object_id: z.string().min(1).nullable().exactOptional(),
        interval: z.string().min(1).exactOptional(),
        grace_period: z.string().min(1).exactOptional(),
        reviewer_groups: z.array(z.uuid()).exactOptional(),
        min_reviewers: z.int().min(0).max(32767).exactOptional(),
        min_reviewers_is_per_group: z.boolean().exactOptional(),
        reviewers: z.array(z.uuid()).exactOptional(),
        notification_transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
      }),
    )
    .output(LifecycleRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRules: t.procedure
    .input(
      z.object({
        action: OffboardingActionEnumSchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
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
    .input(z.object({ id: z.uuid() }))
    .output(UserExpirationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLifecycleUserExpirationRulesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        pk: z.uuid().exactOptional(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        activity_basis: ActivityBasisEnumSchema.meta({
          description: 'Measure inactivity from the last login or successful user activity.',
        }).exactOptional(),
        group: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
          })
          .exactOptional(),
        user_types: z
          .array(UserTypeEnumSchema)
          .meta({
            description:
              'Only expire users of these types. Service accounts are excluded by default.',
          })
          .exactOptional(),
        inactivity_duration: z
          .string()
          .min(1)
          .meta({ description: 'How long a user may be inactive before they are expired.' })
          .exactOptional(),
        action: OffboardingActionEnumSchema.exactOptional(),
        revoke_sessions: z.boolean().exactOptional(),
        revoke_tokens: z.boolean().exactOptional(),
        warn_before: z
          .string()
          .nullable()
          .meta({
            description:
              'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
          })
          .exactOptional(),
        notification_transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
        exclude_superusers: z
          .boolean()
          .meta({ description: 'Never expire members of a superuser group.' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      }),
    )
    .output(UserExpirationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleUserExpirationRulesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLifecycleUserExpirationRulesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        pk: z.uuid().exactOptional(),
        name: z.string().min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
        activity_basis: ActivityBasisEnumSchema.meta({
          description: 'Measure inactivity from the last login or successful user activity.',
        }).exactOptional(),
        group: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
          })
          .exactOptional(),
        user_types: z
          .array(UserTypeEnumSchema)
          .meta({
            description:
              'Only expire users of these types. Service accounts are excluded by default.',
          })
          .exactOptional(),
        inactivity_duration: z
          .string()
          .min(1)
          .meta({ description: 'How long a user may be inactive before they are expired.' })
          .exactOptional(),
        action: OffboardingActionEnumSchema.exactOptional(),
        revoke_sessions: z.boolean().exactOptional(),
        revoke_tokens: z.boolean().exactOptional(),
        warn_before: z
          .string()
          .nullable()
          .meta({
            description:
              'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
          })
          .exactOptional(),
        notification_transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
        exclude_superusers: z
          .boolean()
          .meta({ description: 'Never expire members of a superuser group.' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      }),
    )
    .output(UserExpirationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesIdPreview: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(UserExpirationRulePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleUserExpirationRulesIdPreview: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        pk: z.uuid().exactOptional(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        activity_basis: ActivityBasisEnumSchema.meta({
          description: 'Measure inactivity from the last login or successful user activity.',
        }).exactOptional(),
        group: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
          })
          .exactOptional(),
        user_types: z
          .array(UserTypeEnumSchema)
          .meta({
            description:
              'Only expire users of these types. Service accounts are excluded by default.',
          })
          .exactOptional(),
        inactivity_duration: z
          .string()
          .min(1)
          .meta({ description: 'How long a user may be inactive before they are expired.' })
          .exactOptional(),
        action: OffboardingActionEnumSchema.exactOptional(),
        revoke_sessions: z.boolean().exactOptional(),
        revoke_tokens: z.boolean().exactOptional(),
        warn_before: z
          .string()
          .nullable()
          .meta({
            description:
              'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
          })
          .exactOptional(),
        notification_transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
        exclude_superusers: z
          .boolean()
          .meta({ description: 'Never expire members of a superuser group.' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      }),
    )
    .output(UserExpirationRulePreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesIdUsedBy: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserOffboarding: t.procedure
    .input(
      z.object({
        action: OffboardingActionEnumSchema.exactOptional(),
        generated: z.boolean().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        rule: z.uuid().exactOptional(),
        rule__isnull: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        status: OffboardingStatusEnumSchema.exactOptional(),
        user__uuid: z.uuid().exactOptional(),
      }),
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
    .input(z.object({ id: z.uuid() }))
    .output(UserOffboardingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleUserOffboardingId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

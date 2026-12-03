import { os } from '@orpc/server'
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

export const postLifecycleIterations = os
  .route({
    method: 'POST',
    path: '/lifecycle/iterations/',
    tags: ['lifecycle'],
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
    successStatus: 201,
  })
  .input(LifecycleIterationRequestSchema)
  .output(LifecycleIterationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleIterationsLatestContentTypeObjectId = os
  .route({
    method: 'GET',
    path: '/lifecycle/iterations/latest/{content_type}/{object_id}/',
    tags: ['lifecycle'],
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .input(
    z.object({
      content_type: z.string().regex(/^[^\/]+$/),
      object_id: z.string().regex(/^[^\/]+$/),
      ordering: z.string().exactOptional(),
      search: z.string().exactOptional(),
      user_is_reviewer: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(LifecycleIterationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleIterationsOpen = os
  .route({
    method: 'GET',
    path: '/lifecycle/iterations/open/',
    tags: ['lifecycle'],
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      user_is_reviewer: z.stringbool().exactOptional(),
    }),
  )
  .output(PaginatedLifecycleIterationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLifecycleReviews = os
  .route({
    method: 'POST',
    path: '/lifecycle/reviews/',
    tags: ['lifecycle'],
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
    successStatus: 201,
  })
  .input(ReviewRequestSchema)
  .output(ReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleRules = os
  .route({ method: 'GET', path: '/lifecycle/rules/', tags: ['lifecycle'] })
  .input(
    z.object({
      content_type__model: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedLifecycleRuleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLifecycleRules = os
  .route({ method: 'POST', path: '/lifecycle/rules/', tags: ['lifecycle'], successStatus: 201 })
  .input(LifecycleRuleRequestSchema)
  .output(LifecycleRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleRulesId = os
  .route({ method: 'GET', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
  .input(z.object({ id: z.uuid() }))
  .output(LifecycleRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLifecycleRulesId = os
  .route({ method: 'PUT', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLifecycleRulesId = os
  .route({
    method: 'DELETE',
    path: '/lifecycle/rules/{id}/',
    tags: ['lifecycle'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLifecycleRulesId = os
  .route({ method: 'PATCH', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleUserExpirationRules = os
  .route({
    method: 'GET',
    path: '/lifecycle/user_expiration_rules/',
    tags: ['lifecycle'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      action: OffboardingActionEnumSchema.exactOptional(),
      enabled: z.stringbool().exactOptional(),
      group: z.uuid().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pbm_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedUserExpirationRuleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLifecycleUserExpirationRules = os
  .route({
    method: 'POST',
    path: '/lifecycle/user_expiration_rules/',
    tags: ['lifecycle'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(UserExpirationRuleRequestSchema)
  .output(UserExpirationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleUserExpirationRulesId = os
  .route({
    method: 'GET',
    path: '/lifecycle/user_expiration_rules/{id}/',
    tags: ['lifecycle'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ id: z.uuid() }))
  .output(UserExpirationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLifecycleUserExpirationRulesId = os
  .route({
    method: 'PUT',
    path: '/lifecycle/user_expiration_rules/{id}/',
    tags: ['lifecycle'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLifecycleUserExpirationRulesId = os
  .route({
    method: 'DELETE',
    path: '/lifecycle/user_expiration_rules/{id}/',
    tags: ['lifecycle'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLifecycleUserExpirationRulesId = os
  .route({
    method: 'PATCH',
    path: '/lifecycle/user_expiration_rules/{id}/',
    tags: ['lifecycle'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleUserExpirationRulesIdPreview = os
  .route({
    method: 'GET',
    path: '/lifecycle/user_expiration_rules/{id}/preview/',
    tags: ['lifecycle'],
    description:
      'Preview new offboardings and changes to pending rows if this rule is enabled.\n\nPOST accepts unsaved edits to the rule. Neither method saves the rule, changes\noffboardings, or sends warnings. Existing policy bindings still apply.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(UserExpirationRulePreviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLifecycleUserExpirationRulesIdPreview = os
  .route({
    method: 'POST',
    path: '/lifecycle/user_expiration_rules/{id}/preview/',
    tags: ['lifecycle'],
    description:
      'Preview new offboardings and changes to pending rows if this rule is enabled.\n\nPOST accepts unsaved edits to the rule. Neither method saves the rule, changes\noffboardings, or sends warnings. Existing policy bindings still apply.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleUserExpirationRulesIdUsedBy = os
  .route({
    method: 'GET',
    path: '/lifecycle/user_expiration_rules/{id}/used_by/',
    tags: ['lifecycle'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleUserOffboarding = os
  .route({ method: 'GET', path: '/lifecycle/user_offboarding/', tags: ['lifecycle'] })
  .input(
    z.object({
      action: OffboardingActionEnumSchema.exactOptional(),
      generated: z.stringbool().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      rule: z.uuid().exactOptional(),
      rule__isnull: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      status: OffboardingStatusEnumSchema.exactOptional(),
      user__uuid: z.uuid().exactOptional(),
    }),
  )
  .output(PaginatedUserOffboardingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLifecycleUserOffboarding = os
  .route({
    method: 'POST',
    path: '/lifecycle/user_offboarding/',
    tags: ['lifecycle'],
    successStatus: 201,
  })
  .input(UserOffboardingRequestSchema)
  .output(UserOffboardingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleUserOffboardingId = os
  .route({ method: 'GET', path: '/lifecycle/user_offboarding/{id}/', tags: ['lifecycle'] })
  .input(z.object({ id: z.uuid() }))
  .output(UserOffboardingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLifecycleUserOffboardingId = os
  .route({
    method: 'DELETE',
    path: '/lifecycle/user_offboarding/{id}/',
    tags: ['lifecycle'],
    description:
      'Cancel a pending offboarding instead of deleting the record.\n\nThe row is retained (as `CANCELED`) so the offboarding stays visible in\nthe audit history; deletion would erase who scheduled and cancelled it.\nYou cannot cancel an offboarding that targets you.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

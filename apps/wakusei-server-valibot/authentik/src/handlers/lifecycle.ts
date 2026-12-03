import { os } from '@orpc/server'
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
    v.object({
      content_type: v.pipe(v.string(), v.regex(/^[^\/]+$/)),
      object_id: v.pipe(v.string(), v.regex(/^[^\/]+$/)),
      ordering: v.optional(v.string()),
      search: v.optional(v.string()),
      user_is_reviewer: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(LifecycleIterationSchema))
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
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
      user_is_reviewer: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      content_type__model: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLifecycleRulesId = os
  .route({ method: 'PUT', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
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
      min_reviewers: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLifecycleRulesId = os
  .route({
    method: 'DELETE',
    path: '/lifecycle/rules/{id}/',
    tags: ['lifecycle'],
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLifecycleRulesId = os
  .route({ method: 'PATCH', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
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
      min_reviewers: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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
    v.object({
      action: v.optional(OffboardingActionEnumSchema),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      group: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleUserExpirationRulesIdPreview = os
  .route({
    method: 'GET',
    path: '/lifecycle/user_expiration_rules/{id}/preview/',
    tags: ['lifecycle'],
    description:
      'Preview new offboardings and changes to pending rows if this rule is enabled.\n\nPOST accepts unsaved edits to the rule. Neither method saves the rule, changes\noffboardings, or sends warnings. Existing policy bindings still apply.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleUserExpirationRulesIdUsedBy = os
  .route({
    method: 'GET',
    path: '/lifecycle/user_expiration_rules/{id}/used_by/',
    tags: ['lifecycle'],
    description: 'Get a list of all objects that use this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleUserOffboarding = os
  .route({ method: 'GET', path: '/lifecycle/user_offboarding/', tags: ['lifecycle'] })
  .input(
    v.object({
      action: v.optional(OffboardingActionEnumSchema),
      generated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
      rule: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      rule__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      status: v.optional(OffboardingStatusEnumSchema),
      user__uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

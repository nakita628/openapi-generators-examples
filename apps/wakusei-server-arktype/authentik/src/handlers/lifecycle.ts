import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      content_type: type('string').and(/^[^\/]+$/),
      object_id: type('string').and(/^[^\/]+$/),
      'ordering?': type('string'),
      'search?': type('string'),
      'user_is_reviewer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(LifecycleIterationSchema).array())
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
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'user_is_reviewer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'content_type__model?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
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
  .input(type({ id: type('string.uuid') }))
  .output(LifecycleRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLifecycleRulesId = os
  .route({ method: 'PUT', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
  .input(
    type({
      id: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      content_type: ContentTypeEnumSchema,
      'object_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'interval?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'grace_period?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'reviewer_groups?': type('string.uuid[]'),
      'min_reviewers?': type('number.integer >= 0 & number.integer <= 32767'),
      'min_reviewers_is_per_group?': type('boolean'),
      reviewers: type('string.uuid[]'),
      'notification_transports?': type('string.uuid[]').describe(
        'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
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
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLifecycleRulesId = os
  .route({ method: 'PATCH', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
  .input(
    type({
      id: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'content_type?': ContentTypeEnumSchema,
      'object_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'interval?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'grace_period?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'reviewer_groups?': type('string.uuid[]'),
      'min_reviewers?': type('number.integer >= 0 & number.integer <= 32767'),
      'min_reviewers_is_per_group?': type('boolean'),
      'reviewers?': type('string.uuid[]'),
      'notification_transports?': type('string.uuid[]').describe(
        'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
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
    type({
      'action?': OffboardingActionEnumSchema,
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'group?': type('string.uuid'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pbm_uuid?': type('string.uuid'),
      'search?': type('string'),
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'pk?': type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      'activity_basis?': ActivityBasisEnumSchema.describe(
        'Measure inactivity from the last login or successful user activity.',
      ),
      'group?': type('string.uuid | null').describe(
        'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
      ),
      'user_types?': type(UserTypeEnumSchema)
        .array()
        .describe('Only expire users of these types. Service accounts are excluded by default.'),
      'inactivity_duration?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('How long a user may be inactive before they are expired.'),
      'action?': OffboardingActionEnumSchema,
      'revoke_sessions?': type('boolean'),
      'revoke_tokens?': type('boolean'),
      'warn_before?': type('string | null').describe(
        'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
      ),
      'notification_transports?': type('string.uuid[]').describe(
        'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      ),
      'exclude_superusers?': type('boolean').describe('Never expire members of a superuser group.'),
      'policy_engine_mode?': PolicyEngineModeSchema,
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'pk?': type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      'activity_basis?': ActivityBasisEnumSchema.describe(
        'Measure inactivity from the last login or successful user activity.',
      ),
      'group?': type('string.uuid | null').describe(
        'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
      ),
      'user_types?': type(UserTypeEnumSchema)
        .array()
        .describe('Only expire users of these types. Service accounts are excluded by default.'),
      'inactivity_duration?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('How long a user may be inactive before they are expired.'),
      'action?': OffboardingActionEnumSchema,
      'revoke_sessions?': type('boolean'),
      'revoke_tokens?': type('boolean'),
      'warn_before?': type('string | null').describe(
        'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
      ),
      'notification_transports?': type('string.uuid[]').describe(
        'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      ),
      'exclude_superusers?': type('boolean').describe('Never expire members of a superuser group.'),
      'policy_engine_mode?': PolicyEngineModeSchema,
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'pk?': type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      'activity_basis?': ActivityBasisEnumSchema.describe(
        'Measure inactivity from the last login or successful user activity.',
      ),
      'group?': type('string.uuid | null').describe(
        'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
      ),
      'user_types?': type(UserTypeEnumSchema)
        .array()
        .describe('Only expire users of these types. Service accounts are excluded by default.'),
      'inactivity_duration?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('How long a user may be inactive before they are expired.'),
      'action?': OffboardingActionEnumSchema,
      'revoke_sessions?': type('boolean'),
      'revoke_tokens?': type('boolean'),
      'warn_before?': type('string | null').describe(
        'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
      ),
      'notification_transports?': type('string.uuid[]').describe(
        'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      ),
      'exclude_superusers?': type('boolean').describe('Never expire members of a superuser group.'),
      'policy_engine_mode?': PolicyEngineModeSchema,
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
  .input(type({ id: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLifecycleUserOffboarding = os
  .route({ method: 'GET', path: '/lifecycle/user_offboarding/', tags: ['lifecycle'] })
  .input(
    type({
      'action?': OffboardingActionEnumSchema,
      'generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rule?': type('string.uuid'),
      'rule__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
      'status?': OffboardingStatusEnumSchema,
      'user__uuid?': type('string.uuid'),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

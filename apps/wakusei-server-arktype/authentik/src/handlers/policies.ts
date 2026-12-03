import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getPoliciesAll = os
  .route({
    method: 'GET',
    path: '/policies/all/',
    tags: ['policies'],
    description: 'Policy Viewset',
  })
  .input(
    type({
      'bindings__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'promptstage__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
    }),
  )
  .output(PaginatedPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAllPolicyUuid = os
  .route({
    method: 'GET',
    path: '/policies/all/{policy_uuid}/',
    tags: ['policies'],
    description: 'Policy Viewset',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesAllPolicyUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/all/{policy_uuid}/',
    tags: ['policies'],
    description: 'Policy Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesAllPolicyUuidTest = os
  .route({
    method: 'POST',
    path: '/policies/all/{policy_uuid}/test/',
    tags: ['policies'],
    description: 'Test policy',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      user: type('number.integer'),
      'context?': type({ '[string]': 'unknown' }),
    }),
  )
  .output(PolicyTestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAllPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/all/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesAllCacheClear = os
  .route({
    method: 'POST',
    path: '/policies/all/cache_clear/',
    tags: ['policies'],
    description: 'Clear policy cache',
    successStatus: 204,
    successDescription: 'Successfully cleared cache',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAllCacheInfo = os
  .route({
    method: 'GET',
    path: '/policies/all/cache_info/',
    tags: ['policies'],
    description: 'Info about cached policies',
  })
  .output(CacheSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesAllTypes = os
  .route({
    method: 'GET',
    path: '/policies/all/types/',
    tags: ['policies'],
    description: 'Get all creatable types',
  })
  .output(type(TypeCreateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesBindings = os
  .route({
    method: 'GET',
    path: '/policies/bindings/',
    tags: ['policies'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    type({
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'policy?': type('string.uuid'),
      'policy__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
      'target?': type('string.uuid'),
      'target_in?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PaginatedPolicyBindingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesBindings = os
  .route({
    method: 'POST',
    path: '/policies/bindings/',
    tags: ['policies'],
    description: 'PolicyBinding Viewset',
    successStatus: 201,
  })
  .input(PolicyBindingRequestSchema)
  .output(PolicyBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesBindingsPolicyBindingUuid = os
  .route({
    method: 'GET',
    path: '/policies/bindings/{policy_binding_uuid}/',
    tags: ['policies'],
    description: 'PolicyBinding Viewset',
  })
  .input(type({ policy_binding_uuid: type('string.uuid') }))
  .output(PolicyBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesBindingsPolicyBindingUuid = os
  .route({
    method: 'PUT',
    path: '/policies/bindings/{policy_binding_uuid}/',
    tags: ['policies'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    type({
      policy_binding_uuid: type('string.uuid'),
      'policy?': type('string.uuid | null'),
      'group?': type('string.uuid | null'),
      'user?': type('number.integer | null'),
      target: type('string.uuid'),
      'negate?': type('boolean').describe(
        'Negates the outcome of the policy. Messages are unaffected.',
      ),
      'enabled?': type('boolean'),
      'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
      order: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'Timeout after which Policy execution is terminated.',
      ),
      'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
    }),
  )
  .output(PolicyBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesBindingsPolicyBindingUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/bindings/{policy_binding_uuid}/',
    tags: ['policies'],
    description: 'PolicyBinding Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ policy_binding_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesBindingsPolicyBindingUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/bindings/{policy_binding_uuid}/',
    tags: ['policies'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    type({
      policy_binding_uuid: type('string.uuid'),
      'policy?': type('string.uuid | null'),
      'group?': type('string.uuid | null'),
      'user?': type('number.integer | null'),
      'target?': type('string.uuid'),
      'negate?': type('boolean').describe(
        'Negates the outcome of the policy. Messages are unaffected.',
      ),
      'enabled?': type('boolean'),
      'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
      'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'Timeout after which Policy execution is terminated.',
      ),
      'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
    }),
  )
  .output(PolicyBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesBindingsPolicyBindingUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/bindings/{policy_binding_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ policy_binding_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesDummy = os
  .route({
    method: 'GET',
    path: '/policies/dummy/',
    tags: ['policies'],
    description: 'Dummy Viewset',
  })
  .input(
    type({
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'policy_uuid?': type('string.uuid'),
      'result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
      'wait_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'wait_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PaginatedDummyPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesDummy = os
  .route({
    method: 'POST',
    path: '/policies/dummy/',
    tags: ['policies'],
    description: 'Dummy Viewset',
    successStatus: 201,
  })
  .input(DummyPolicyRequestSchema)
  .output(DummyPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesDummyPolicyUuid = os
  .route({
    method: 'GET',
    path: '/policies/dummy/{policy_uuid}/',
    tags: ['policies'],
    description: 'Dummy Viewset',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(DummyPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesDummyPolicyUuid = os
  .route({
    method: 'PUT',
    path: '/policies/dummy/{policy_uuid}/',
    tags: ['policies'],
    description: 'Dummy Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'result?': type('boolean'),
      'wait_min?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'wait_max?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(DummyPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesDummyPolicyUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/dummy/{policy_uuid}/',
    tags: ['policies'],
    description: 'Dummy Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesDummyPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/dummy/{policy_uuid}/',
    tags: ['policies'],
    description: 'Dummy Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'result?': type('boolean'),
      'wait_min?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'wait_max?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(DummyPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesDummyPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/dummy/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesEventMatcher = os
  .route({
    method: 'GET',
    path: '/policies/event_matcher/',
    tags: ['policies'],
    description: 'Event Matcher Policy Viewset',
  })
  .input(
    type({
      'action?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(EventActionsSchema)
          .or('null')
          .describe(
            'Match created events with this action type. When left empty, all action types will be matched.\n\n',
          ),
      ),
      'app?': type('string'),
      'client_ip?': type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'model?': type('string'),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'policy_uuid?': type('string.uuid'),
      'query?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(PaginatedEventMatcherPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesEventMatcher = os
  .route({
    method: 'POST',
    path: '/policies/event_matcher/',
    tags: ['policies'],
    description: 'Event Matcher Policy Viewset',
    successStatus: 201,
  })
  .input(EventMatcherPolicyRequestSchema)
  .output(EventMatcherPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesEventMatcherPolicyUuid = os
  .route({
    method: 'GET',
    path: '/policies/event_matcher/{policy_uuid}/',
    tags: ['policies'],
    description: 'Event Matcher Policy Viewset',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(EventMatcherPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesEventMatcherPolicyUuid = os
  .route({
    method: 'PUT',
    path: '/policies/event_matcher/{policy_uuid}/',
    tags: ['policies'],
    description: 'Event Matcher Policy Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'action?': type(EventActionsSchema)
        .or('null')
        .describe(
          'Match created events with this action type. When left empty, all action types will be matched.',
        ),
      'client_ip?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
        ),
      'app?': type(AppEnumSchema)
        .or('null')
        .describe(
          'Match events created by selected application. When left empty, all applications are matched.',
        ),
      'model?': type(ModelEnumSchema)
        .or('null')
        .describe(
          "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
        ),
      'query?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
    }),
  )
  .output(EventMatcherPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesEventMatcherPolicyUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/event_matcher/{policy_uuid}/',
    tags: ['policies'],
    description: 'Event Matcher Policy Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesEventMatcherPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/event_matcher/{policy_uuid}/',
    tags: ['policies'],
    description: 'Event Matcher Policy Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'action?': type(EventActionsSchema)
        .or('null')
        .describe(
          'Match created events with this action type. When left empty, all action types will be matched.',
        ),
      'client_ip?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
        ),
      'app?': type(AppEnumSchema)
        .or('null')
        .describe(
          'Match events created by selected application. When left empty, all applications are matched.',
        ),
      'model?': type(ModelEnumSchema)
        .or('null')
        .describe(
          "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
        ),
      'query?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
    }),
  )
  .output(EventMatcherPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesEventMatcherPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/event_matcher/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesExpression = os
  .route({
    method: 'GET',
    path: '/policies/expression/',
    tags: ['policies'],
    description: 'Source Viewset',
  })
  .input(
    type({
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expression?': type('string'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'policy_uuid?': type('string.uuid'),
      'search?': type('string'),
    }),
  )
  .output(PaginatedExpressionPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesExpression = os
  .route({
    method: 'POST',
    path: '/policies/expression/',
    tags: ['policies'],
    description: 'Source Viewset',
    successStatus: 201,
  })
  .input(ExpressionPolicyRequestSchema)
  .output(ExpressionPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesExpressionPolicyUuid = os
  .route({
    method: 'GET',
    path: '/policies/expression/{policy_uuid}/',
    tags: ['policies'],
    description: 'Source Viewset',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(ExpressionPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesExpressionPolicyUuid = os
  .route({
    method: 'PUT',
    path: '/policies/expression/{policy_uuid}/',
    tags: ['policies'],
    description: 'Source Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(ExpressionPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesExpressionPolicyUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/expression/{policy_uuid}/',
    tags: ['policies'],
    description: 'Source Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesExpressionPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/expression/{policy_uuid}/',
    tags: ['policies'],
    description: 'Source Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(ExpressionPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesExpressionPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/expression/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesGeoip = os
  .route({
    method: 'GET',
    path: '/policies/geoip/',
    tags: ['policies'],
    description: 'GeoIP Viewset',
  })
  .input(
    type({
      'name?': type('string'),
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
  .output(PaginatedGeoIPPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesGeoip = os
  .route({
    method: 'POST',
    path: '/policies/geoip/',
    tags: ['policies'],
    description: 'GeoIP Viewset',
    successStatus: 201,
  })
  .input(GeoIPPolicyRequestSchema)
  .output(GeoIPPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesGeoipPolicyUuid = os
  .route({
    method: 'GET',
    path: '/policies/geoip/{policy_uuid}/',
    tags: ['policies'],
    description: 'GeoIP Viewset',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(GeoIPPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesGeoipPolicyUuid = os
  .route({
    method: 'PUT',
    path: '/policies/geoip/{policy_uuid}/',
    tags: ['policies'],
    description: 'GeoIP Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      countries: type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
      'check_history_distance?': type('boolean'),
      'history_max_distance_km?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
      'distance_tolerance_km?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'history_login_count?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'check_impossible_travel?': type('boolean'),
      'impossible_tolerance_km?': type('number.integer >= 0 & number.integer <= 2147483647'),
    }),
  )
  .output(GeoIPPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesGeoipPolicyUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/geoip/{policy_uuid}/',
    tags: ['policies'],
    description: 'GeoIP Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesGeoipPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/geoip/{policy_uuid}/',
    tags: ['policies'],
    description: 'GeoIP Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      'countries?': type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
      'check_history_distance?': type('boolean'),
      'history_max_distance_km?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
      'distance_tolerance_km?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'history_login_count?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'check_impossible_travel?': type('boolean'),
      'impossible_tolerance_km?': type('number.integer >= 0 & number.integer <= 2147483647'),
    }),
  )
  .output(GeoIPPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesGeoipPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/geoip/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesGeoipIso3166 = os
  .route({
    method: 'GET',
    path: '/policies/geoip_iso3166/',
    tags: ['policies'],
    description: 'Get all countries in ISO-3166-1',
  })
  .output(type(DetailedCountrySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPassword = os
  .route({
    method: 'GET',
    path: '/policies/password/',
    tags: ['policies'],
    description: 'Password Policy Viewset',
  })
  .input(
    type({
      'amount_digits?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_lowercase?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_symbols?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_uppercase?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'check_have_i_been_pwned?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'check_static_rules?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'check_zxcvbn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error_message?': type('string'),
      'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hibp_allowed_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'length_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'password_field?': type('string'),
      'policy_uuid?': type('string.uuid'),
      'search?': type('string'),
      'symbol_charset?': type('string'),
      'zxcvbn_score_threshold?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PaginatedPasswordPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesPassword = os
  .route({
    method: 'POST',
    path: '/policies/password/',
    tags: ['policies'],
    description: 'Password Policy Viewset',
    successStatus: 201,
  })
  .input(PasswordPolicyRequestSchema)
  .output(PasswordPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPasswordPolicyUuid = os
  .route({
    method: 'GET',
    path: '/policies/password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Policy Viewset',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(PasswordPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesPasswordPolicyUuid = os
  .route({
    method: 'PUT',
    path: '/policies/password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Policy Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'password_field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Field key to check, field keys defined in Prompt stages are available.'),
      'amount_digits?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'amount_uppercase?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'amount_lowercase?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'amount_symbols?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'length_min?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'symbol_charset?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'error_message?': type('string'),
      'check_static_rules?': type('boolean'),
      'check_have_i_been_pwned?': type('boolean'),
      'check_zxcvbn?': type('boolean'),
      'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'How many times the password hash is allowed to be on haveibeenpwned',
      ),
      'zxcvbn_score_threshold?': type(
        'number.integer >= 0 & number.integer <= 2147483647',
      ).describe('If the zxcvbn score is equal or less than this value, the policy will fail.'),
    }),
  )
  .output(PasswordPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesPasswordPolicyUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Policy Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesPasswordPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Policy Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'password_field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Field key to check, field keys defined in Prompt stages are available.'),
      'amount_digits?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'amount_uppercase?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'amount_lowercase?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'amount_symbols?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'length_min?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'symbol_charset?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'error_message?': type('string'),
      'check_static_rules?': type('boolean'),
      'check_have_i_been_pwned?': type('boolean'),
      'check_zxcvbn?': type('boolean'),
      'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'How many times the password hash is allowed to be on haveibeenpwned',
      ),
      'zxcvbn_score_threshold?': type(
        'number.integer >= 0 & number.integer <= 2147483647',
      ).describe('If the zxcvbn score is equal or less than this value, the policy will fail.'),
    }),
  )
  .output(PasswordPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPasswordPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/password/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPasswordExpiry = os
  .route({
    method: 'GET',
    path: '/policies/password_expiry/',
    tags: ['policies'],
    description: 'Password Expiry Viewset',
  })
  .input(
    type({
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'days?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'deny_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'policy_uuid?': type('string.uuid'),
      'search?': type('string'),
    }),
  )
  .output(PaginatedPasswordExpiryPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesPasswordExpiry = os
  .route({
    method: 'POST',
    path: '/policies/password_expiry/',
    tags: ['policies'],
    description: 'Password Expiry Viewset',
    successStatus: 201,
  })
  .input(PasswordExpiryPolicyRequestSchema)
  .output(PasswordExpiryPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPasswordExpiryPolicyUuid = os
  .route({
    method: 'GET',
    path: '/policies/password_expiry/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Expiry Viewset',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(PasswordExpiryPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesPasswordExpiryPolicyUuid = os
  .route({
    method: 'PUT',
    path: '/policies/password_expiry/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Expiry Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      days: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'deny_only?': type('boolean'),
    }),
  )
  .output(PasswordExpiryPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesPasswordExpiryPolicyUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/password_expiry/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Expiry Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesPasswordExpiryPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/password_expiry/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Expiry Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'days?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'deny_only?': type('boolean'),
    }),
  )
  .output(PasswordExpiryPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPasswordExpiryPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/password_expiry/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputation = os
  .route({
    method: 'GET',
    path: '/policies/reputation/',
    tags: ['policies'],
    description: 'Reputation Policy Viewset',
  })
  .input(
    type({
      'check_ip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'check_username?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'policy_uuid?': type('string.uuid'),
      'search?': type('string'),
      'threshold?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PaginatedReputationPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesReputation = os
  .route({
    method: 'POST',
    path: '/policies/reputation/',
    tags: ['policies'],
    description: 'Reputation Policy Viewset',
    successStatus: 201,
  })
  .input(ReputationPolicyRequestSchema)
  .output(ReputationPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationPolicyUuid = os
  .route({
    method: 'GET',
    path: '/policies/reputation/{policy_uuid}/',
    tags: ['policies'],
    description: 'Reputation Policy Viewset',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(ReputationPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesReputationPolicyUuid = os
  .route({
    method: 'PUT',
    path: '/policies/reputation/{policy_uuid}/',
    tags: ['policies'],
    description: 'Reputation Policy Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'check_ip?': type('boolean'),
      'check_username?': type('boolean'),
      'threshold?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ReputationPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesReputationPolicyUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/reputation/{policy_uuid}/',
    tags: ['policies'],
    description: 'Reputation Policy Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesReputationPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/reputation/{policy_uuid}/',
    tags: ['policies'],
    description: 'Reputation Policy Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'check_ip?': type('boolean'),
      'check_username?': type('boolean'),
      'threshold?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ReputationPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/reputation/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationScores = os
  .route({
    method: 'GET',
    path: '/policies/reputation/scores/',
    tags: ['policies'],
    description: 'Reputation Viewset',
  })
  .input(
    type({
      'identifier?': type('string'),
      'identifier_in?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'ip?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'score?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedReputationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationScoresReputationUuid = os
  .route({
    method: 'GET',
    path: '/policies/reputation/scores/{reputation_uuid}/',
    tags: ['policies'],
    description: 'Reputation Viewset',
  })
  .input(type({ reputation_uuid: type('string.uuid') }))
  .output(ReputationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesReputationScoresReputationUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/reputation/scores/{reputation_uuid}/',
    tags: ['policies'],
    description: 'Reputation Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ reputation_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationScoresReputationUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/reputation/scores/{reputation_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ reputation_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesUniquePassword = os
  .route({
    method: 'GET',
    path: '/policies/unique_password/',
    tags: ['policies'],
    description: 'Password Uniqueness Policy Viewset',
  })
  .input(
    type({
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'name?': type('string'),
      'num_historical_passwords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'password_field?': type('string'),
      'policy_uuid?': type('string.uuid'),
      'search?': type('string'),
    }),
  )
  .output(PaginatedUniquePasswordPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesUniquePassword = os
  .route({
    method: 'POST',
    path: '/policies/unique_password/',
    tags: ['policies'],
    description: 'Password Uniqueness Policy Viewset',
    successStatus: 201,
  })
  .input(UniquePasswordPolicyRequestSchema)
  .output(UniquePasswordPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesUniquePasswordPolicyUuid = os
  .route({
    method: 'GET',
    path: '/policies/unique_password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Uniqueness Policy Viewset',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(UniquePasswordPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesUniquePasswordPolicyUuid = os
  .route({
    method: 'PUT',
    path: '/policies/unique_password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Uniqueness Policy Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'password_field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Field key to check, field keys defined in Prompt stages are available.'),
      'num_historical_passwords?': type(
        'number.integer >= 0 & number.integer <= 2147483647',
      ).describe('Number of passwords to check against.'),
    }),
  )
  .output(UniquePasswordPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesUniquePasswordPolicyUuid = os
  .route({
    method: 'DELETE',
    path: '/policies/unique_password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Uniqueness Policy Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesUniquePasswordPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/unique_password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Uniqueness Policy Viewset',
  })
  .input(
    type({
      policy_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'execution_logging?': type('boolean').describe(
        'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      ),
      'password_field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Field key to check, field keys defined in Prompt stages are available.'),
      'num_historical_passwords?': type(
        'number.integer >= 0 & number.integer <= 2147483647',
      ).describe('Number of passwords to check against.'),
    }),
  )
  .output(UniquePasswordPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesUniquePasswordPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/unique_password/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ policy_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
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

export const getPoliciesAll = os
  .route({
    method: 'GET',
    path: '/policies/all/',
    tags: ['policies'],
    description: 'Policy Viewset',
  })
  .input(
    z.object({
      bindings__isnull: z.stringbool().exactOptional(),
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
      promptstage__isnull: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ policy_uuid: z.uuid() }))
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
  .input(z.object({ policy_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesAllPolicyUuidTest = os
  .route({
    method: 'POST',
    path: '/policies/all/{policy_uuid}/test/',
    tags: ['policies'],
    description: 'Test policy',
  })
  .input(
    z.object({
      policy_uuid: z.uuid(),
      user: z.int(),
      context: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ policy_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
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
  .output(z.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesBindings = os
  .route({
    method: 'GET',
    path: '/policies/bindings/',
    tags: ['policies'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    z.object({
      enabled: z.stringbool().exactOptional(),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      policy: z.uuid().exactOptional(),
      policy__isnull: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      target: z.uuid().exactOptional(),
      target_in: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ policy_binding_uuid: z.uuid() }))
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
  .input(z.object({ policy_binding_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesBindingsPolicyBindingUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/bindings/{policy_binding_uuid}/',
    tags: ['policies'],
    description: 'PolicyBinding Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesBindingsPolicyBindingUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/bindings/{policy_binding_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ policy_binding_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesDummy = os
  .route({
    method: 'GET',
    path: '/policies/dummy/',
    tags: ['policies'],
    description: 'Dummy Viewset',
  })
  .input(
    z.object({
      created: z.iso.datetime({ offset: true }).exactOptional(),
      execution_logging: z.stringbool().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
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
      policy_uuid: z.uuid().exactOptional(),
      result: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      wait_max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      wait_min: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ policy_uuid: z.uuid() }))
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
  .input(z.object({ policy_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesDummyPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/dummy/{policy_uuid}/',
    tags: ['policies'],
    description: 'Dummy Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesDummyPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/dummy/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ policy_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesEventMatcher = os
  .route({
    method: 'GET',
    path: '/policies/event_matcher/',
    tags: ['policies'],
    description: 'Event Matcher Policy Viewset',
  })
  .input(
    z.object({
      action: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          EventActionsSchema.nullable().meta({
            description:
              'Match created events with this action type. When left empty, all action types will be matched.\n\n',
          }),
        )
        .exactOptional(),
      app: z.string().exactOptional(),
      client_ip: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      execution_logging: z.stringbool().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).exactOptional(),
      model: z.string().exactOptional(),
      name: z.string().exactOptional(),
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
      policy_uuid: z.uuid().exactOptional(),
      query: z.string().exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ policy_uuid: z.uuid() }))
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
  .input(z.object({ policy_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesEventMatcherPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/event_matcher/{policy_uuid}/',
    tags: ['policies'],
    description: 'Event Matcher Policy Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesEventMatcherPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/event_matcher/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ policy_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesExpression = os
  .route({
    method: 'GET',
    path: '/policies/expression/',
    tags: ['policies'],
    description: 'Source Viewset',
  })
  .input(
    z.object({
      created: z.iso.datetime({ offset: true }).exactOptional(),
      execution_logging: z.stringbool().exactOptional(),
      expression: z.string().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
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
      policy_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ policy_uuid: z.uuid() }))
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
  .input(z.object({ policy_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesExpressionPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/expression/{policy_uuid}/',
    tags: ['policies'],
    description: 'Source Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesExpressionPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/expression/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ policy_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesGeoip = os
  .route({
    method: 'GET',
    path: '/policies/geoip/',
    tags: ['policies'],
    description: 'GeoIP Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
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
  .input(z.object({ policy_uuid: z.uuid() }))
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
  .input(z.object({ policy_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesGeoipPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/geoip/{policy_uuid}/',
    tags: ['policies'],
    description: 'GeoIP Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesGeoipPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/geoip/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ policy_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesGeoipIso3166 = os
  .route({
    method: 'GET',
    path: '/policies/geoip_iso3166/',
    tags: ['policies'],
    description: 'Get all countries in ISO-3166-1',
  })
  .output(z.array(DetailedCountrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPassword = os
  .route({
    method: 'GET',
    path: '/policies/password/',
    tags: ['policies'],
    description: 'Password Policy Viewset',
  })
  .input(
    z.object({
      amount_digits: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      amount_lowercase: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      amount_symbols: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      amount_uppercase: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      check_have_i_been_pwned: z.stringbool().exactOptional(),
      check_static_rules: z.stringbool().exactOptional(),
      check_zxcvbn: z.stringbool().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      error_message: z.string().exactOptional(),
      execution_logging: z.stringbool().exactOptional(),
      hibp_allowed_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).exactOptional(),
      length_min: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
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
      password_field: z.string().exactOptional(),
      policy_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
      symbol_charset: z.string().exactOptional(),
      zxcvbn_score_threshold: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ policy_uuid: z.uuid() }))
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
  .input(z.object({ policy_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesPasswordPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Policy Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPasswordPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/password/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ policy_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPasswordExpiry = os
  .route({
    method: 'GET',
    path: '/policies/password_expiry/',
    tags: ['policies'],
    description: 'Password Expiry Viewset',
  })
  .input(
    z.object({
      created: z.iso.datetime({ offset: true }).exactOptional(),
      days: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      deny_only: z.stringbool().exactOptional(),
      execution_logging: z.stringbool().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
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
      policy_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ policy_uuid: z.uuid() }))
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
  .input(z.object({ policy_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesPasswordExpiryPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/password_expiry/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Expiry Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPasswordExpiryPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/password_expiry/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ policy_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputation = os
  .route({
    method: 'GET',
    path: '/policies/reputation/',
    tags: ['policies'],
    description: 'Reputation Policy Viewset',
  })
  .input(
    z.object({
      check_ip: z.stringbool().exactOptional(),
      check_username: z.stringbool().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      execution_logging: z.stringbool().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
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
      policy_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
      threshold: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ policy_uuid: z.uuid() }))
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
  .input(z.object({ policy_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesReputationPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/reputation/{policy_uuid}/',
    tags: ['policies'],
    description: 'Reputation Policy Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/reputation/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ policy_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationScores = os
  .route({
    method: 'GET',
    path: '/policies/reputation/scores/',
    tags: ['policies'],
    description: 'Reputation Viewset',
  })
  .input(
    z.object({
      identifier: z.string().exactOptional(),
      identifier_in: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      ip: z.string().exactOptional(),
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
      score: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ reputation_uuid: z.uuid() }))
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
  .input(z.object({ reputation_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationScoresReputationUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/reputation/scores/{reputation_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ reputation_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesUniquePassword = os
  .route({
    method: 'GET',
    path: '/policies/unique_password/',
    tags: ['policies'],
    description: 'Password Uniqueness Policy Viewset',
  })
  .input(
    z.object({
      created: z.iso.datetime({ offset: true }).exactOptional(),
      execution_logging: z.stringbool().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
      num_historical_passwords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      password_field: z.string().exactOptional(),
      policy_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ policy_uuid: z.uuid() }))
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
  .input(z.object({ policy_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesUniquePasswordPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/unique_password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Uniqueness Policy Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesUniquePasswordPolicyUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/unique_password/{policy_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ policy_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

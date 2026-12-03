import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      bindings__isnull: v.optional(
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
      promptstage__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPoliciesAllPolicyUuidTest = os
  .route({
    method: 'POST',
    path: '/policies/all/{policy_uuid}/test/',
    tags: ['policies'],
    description: 'Test policy',
  })
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user: v.pipe(v.number(), v.integer()),
      context: v.optional(v.record(v.string(), v.any())),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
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
  .output(v.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesBindings = os
  .route({
    method: 'GET',
    path: '/policies/bindings/',
    tags: ['policies'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    v.object({
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      policy: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      policy__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      target: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      target_in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      policy_binding_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      policy_binding_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      policy: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      user: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      target: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      negate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Negates the outcome of the policy. Messages are unaffected.'),
        ),
      ),
      enabled: v.optional(v.boolean()),
      dry_run: v.optional(
        v.pipe(v.boolean(), v.description('Execute the policy but ignore its result.')),
      ),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      timeout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('Timeout after which Policy execution is terminated.'),
        ),
      ),
      failure_result: v.optional(
        v.pipe(v.boolean(), v.description('Result if the Policy execution fails.')),
      ),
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
  .input(
    v.object({
      policy_binding_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesBindingsPolicyBindingUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/bindings/{policy_binding_uuid}/',
    tags: ['policies'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    v.object({
      policy_binding_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      policy: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      user: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      target: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      negate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Negates the outcome of the policy. Messages are unaffected.'),
        ),
      ),
      enabled: v.optional(v.boolean()),
      dry_run: v.optional(
        v.pipe(v.boolean(), v.description('Execute the policy but ignore its result.')),
      ),
      order: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      timeout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('Timeout after which Policy execution is terminated.'),
        ),
      ),
      failure_result: v.optional(
        v.pipe(v.boolean(), v.description('Result if the Policy execution fails.')),
      ),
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
  .input(
    v.object({
      policy_binding_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesDummy = os
  .route({
    method: 'GET',
    path: '/policies/dummy/',
    tags: ['policies'],
    description: 'Dummy Viewset',
  })
  .input(
    v.object({
      created: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      execution_logging: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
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
      policy_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      result: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      wait_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      wait_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      result: v.optional(v.boolean()),
      wait_min: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      wait_max: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesDummyPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/dummy/{policy_uuid}/',
    tags: ['policies'],
    description: 'Dummy Viewset',
  })
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      result: v.optional(v.boolean()),
      wait_min: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      wait_max: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesEventMatcher = os
  .route({
    method: 'GET',
    path: '/policies/event_matcher/',
    tags: ['policies'],
    description: 'Event Matcher Policy Viewset',
  })
  .input(
    v.object({
      action: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(EventActionsSchema),
          ),
          v.description(
            'Match created events with this action type. When left empty, all action types will be matched.\n\n',
          ),
        ),
      ),
      app: v.optional(v.string()),
      client_ip: v.optional(v.string()),
      created: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      execution_logging: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      model: v.optional(v.string()),
      name: v.optional(v.string()),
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
      policy_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      query: v.optional(v.string()),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      action: v.optional(
        v.pipe(
          v.nullable(EventActionsSchema),
          v.description(
            'Match created events with this action type. When left empty, all action types will be matched.',
          ),
        ),
      ),
      client_ip: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
          ),
        ),
      ),
      app: v.optional(
        v.pipe(
          v.nullable(AppEnumSchema),
          v.description(
            'Match events created by selected application. When left empty, all applications are matched.',
          ),
        ),
      ),
      model: v.optional(
        v.pipe(
          v.nullable(ModelEnumSchema),
          v.description(
            "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
          ),
        ),
      ),
      query: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesEventMatcherPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/event_matcher/{policy_uuid}/',
    tags: ['policies'],
    description: 'Event Matcher Policy Viewset',
  })
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      action: v.optional(
        v.pipe(
          v.nullable(EventActionsSchema),
          v.description(
            'Match created events with this action type. When left empty, all action types will be matched.',
          ),
        ),
      ),
      client_ip: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
          ),
        ),
      ),
      app: v.optional(
        v.pipe(
          v.nullable(AppEnumSchema),
          v.description(
            'Match events created by selected application. When left empty, all applications are matched.',
          ),
        ),
      ),
      model: v.optional(
        v.pipe(
          v.nullable(ModelEnumSchema),
          v.description(
            "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
          ),
        ),
      ),
      query: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesExpression = os
  .route({
    method: 'GET',
    path: '/policies/expression/',
    tags: ['policies'],
    description: 'Source Viewset',
  })
  .input(
    v.object({
      created: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      execution_logging: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expression: v.optional(v.string()),
      last_updated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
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
      policy_uuid: v.optional(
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesExpressionPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/expression/{policy_uuid}/',
    tags: ['policies'],
    description: 'Source Viewset',
  })
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesGeoip = os
  .route({
    method: 'GET',
    path: '/policies/geoip/',
    tags: ['policies'],
    description: 'GeoIP Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      asns: v.optional(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      countries: v.pipe(v.array(CountryCodeEnumSchema), v.maxLength(249)),
      check_history_distance: v.optional(v.boolean()),
      history_max_distance_km: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      distance_tolerance_km: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      history_login_count: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      check_impossible_travel: v.optional(v.boolean()),
      impossible_tolerance_km: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesGeoipPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/geoip/{policy_uuid}/',
    tags: ['policies'],
    description: 'GeoIP Viewset',
  })
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      asns: v.optional(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      countries: v.optional(v.pipe(v.array(CountryCodeEnumSchema), v.maxLength(249))),
      check_history_distance: v.optional(v.boolean()),
      history_max_distance_km: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      distance_tolerance_km: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      history_login_count: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      check_impossible_travel: v.optional(v.boolean()),
      impossible_tolerance_km: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesGeoipIso3166 = os
  .route({
    method: 'GET',
    path: '/policies/geoip_iso3166/',
    tags: ['policies'],
    description: 'Get all countries in ISO-3166-1',
  })
  .output(v.array(DetailedCountrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPassword = os
  .route({
    method: 'GET',
    path: '/policies/password/',
    tags: ['policies'],
    description: 'Password Policy Viewset',
  })
  .input(
    v.object({
      amount_digits: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      amount_lowercase: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      amount_symbols: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      amount_uppercase: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      check_have_i_been_pwned: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      check_static_rules: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      check_zxcvbn: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      created: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      error_message: v.optional(v.string()),
      execution_logging: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hibp_allowed_count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      length_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name: v.optional(v.string()),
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
      password_field: v.optional(v.string()),
      policy_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
      symbol_charset: v.optional(v.string()),
      zxcvbn_score_threshold: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      password_field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Field key to check, field keys defined in Prompt stages are available.'),
        ),
      ),
      amount_digits: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      amount_uppercase: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      amount_lowercase: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      amount_symbols: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      length_min: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      symbol_charset: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      error_message: v.optional(v.string()),
      check_static_rules: v.optional(v.boolean()),
      check_have_i_been_pwned: v.optional(v.boolean()),
      check_zxcvbn: v.optional(v.boolean()),
      hibp_allowed_count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('How many times the password hash is allowed to be on haveibeenpwned'),
        ),
      ),
      zxcvbn_score_threshold: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'If the zxcvbn score is equal or less than this value, the policy will fail.',
          ),
        ),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesPasswordPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Policy Viewset',
  })
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      password_field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Field key to check, field keys defined in Prompt stages are available.'),
        ),
      ),
      amount_digits: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      amount_uppercase: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      amount_lowercase: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      amount_symbols: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      length_min: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      symbol_charset: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      error_message: v.optional(v.string()),
      check_static_rules: v.optional(v.boolean()),
      check_have_i_been_pwned: v.optional(v.boolean()),
      check_zxcvbn: v.optional(v.boolean()),
      hibp_allowed_count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('How many times the password hash is allowed to be on haveibeenpwned'),
        ),
      ),
      zxcvbn_score_threshold: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'If the zxcvbn score is equal or less than this value, the policy will fail.',
          ),
        ),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPasswordExpiry = os
  .route({
    method: 'GET',
    path: '/policies/password_expiry/',
    tags: ['policies'],
    description: 'Password Expiry Viewset',
  })
  .input(
    v.object({
      created: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      deny_only: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      execution_logging: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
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
      policy_uuid: v.optional(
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      days: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      deny_only: v.optional(v.boolean()),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesPasswordExpiryPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/password_expiry/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Expiry Viewset',
  })
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      days: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      deny_only: v.optional(v.boolean()),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputation = os
  .route({
    method: 'GET',
    path: '/policies/reputation/',
    tags: ['policies'],
    description: 'Reputation Policy Viewset',
  })
  .input(
    v.object({
      check_ip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      check_username: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      created: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      execution_logging: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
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
      policy_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
      threshold: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      check_ip: v.optional(v.boolean()),
      check_username: v.optional(v.boolean()),
      threshold: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesReputationPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/reputation/{policy_uuid}/',
    tags: ['policies'],
    description: 'Reputation Policy Viewset',
  })
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      check_ip: v.optional(v.boolean()),
      check_username: v.optional(v.boolean()),
      threshold: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationScores = os
  .route({
    method: 'GET',
    path: '/policies/reputation/scores/',
    tags: ['policies'],
    description: 'Reputation Viewset',
  })
  .input(
    v.object({
      identifier: v.optional(v.string()),
      identifier_in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ip: v.optional(v.string()),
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
      score: v.optional(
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
  .output(PaginatedReputationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationScoresReputationUuid = os
  .route({
    method: 'GET',
    path: '/policies/reputation/scores/{reputation_uuid}/',
    tags: ['policies'],
    description: 'Reputation Viewset',
  })
  .input(
    v.object({
      reputation_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      reputation_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesReputationScoresReputationUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/policies/reputation/scores/{reputation_uuid}/used_by/',
    tags: ['policies'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      reputation_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesUniquePassword = os
  .route({
    method: 'GET',
    path: '/policies/unique_password/',
    tags: ['policies'],
    description: 'Password Uniqueness Policy Viewset',
  })
  .input(
    v.object({
      created: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      execution_logging: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
      num_historical_passwords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      password_field: v.optional(v.string()),
      policy_uuid: v.optional(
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      password_field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Field key to check, field keys defined in Prompt stages are available.'),
        ),
      ),
      num_historical_passwords: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('Number of passwords to check against.'),
        ),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesUniquePasswordPolicyUuid = os
  .route({
    method: 'PATCH',
    path: '/policies/unique_password/{policy_uuid}/',
    tags: ['policies'],
    description: 'Password Uniqueness Policy Viewset',
  })
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      execution_logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          ),
        ),
      ),
      password_field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Field key to check, field keys defined in Prompt stages are available.'),
        ),
      ),
      num_historical_passwords: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('Number of passwords to check against.'),
        ),
      ),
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
  .input(
    v.object({
      policy_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

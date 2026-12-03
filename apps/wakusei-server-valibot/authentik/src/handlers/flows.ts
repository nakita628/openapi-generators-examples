import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuthenticationEnumSchema,
  CacheSchema,
  ChallengeTypesSchema,
  DeniedActionEnumSchema,
  FlowDesignationEnumSchema,
  FlowDiagramSchema,
  FlowInspectionSchema,
  FlowLayoutEnumSchema,
  FlowRequestSchema,
  FlowSchema,
  FlowStageBindingRequestSchema,
  FlowStageBindingSchema,
  InvalidResponseActionEnumSchema,
  LinkSchema,
  PaginatedFlowListSchema,
  PaginatedFlowStageBindingListSchema,
  PolicyEngineModeSchema,
  UsedBySchema,
} from '../components'

export const getFlowsBindings = os
  .route({
    method: 'GET',
    path: '/flows/bindings/',
    tags: ['flows'],
    description: 'FlowStageBinding Viewset',
  })
  .input(
    v.object({
      evaluate_on_plan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      fsb_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      invalid_response_action: v.optional(
        v.pipe(
          InvalidResponseActionEnumSchema,
          v.description(
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
          ),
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
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      policies: v.optional(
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
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      re_evaluate_policies: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      stage: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      target: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedFlowStageBindingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFlowsBindings = os
  .route({
    method: 'POST',
    path: '/flows/bindings/',
    tags: ['flows'],
    description: 'FlowStageBinding Viewset',
    successStatus: 201,
  })
  .input(FlowStageBindingRequestSchema)
  .output(FlowStageBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsBindingsFsbUuid = os
  .route({
    method: 'GET',
    path: '/flows/bindings/{fsb_uuid}/',
    tags: ['flows'],
    description: 'FlowStageBinding Viewset',
  })
  .input(
    v.object({
      fsb_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FlowStageBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFlowsBindingsFsbUuid = os
  .route({
    method: 'PUT',
    path: '/flows/bindings/{fsb_uuid}/',
    tags: ['flows'],
    description: 'FlowStageBinding Viewset',
  })
  .input(
    v.object({
      fsb_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      target: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      stage: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      evaluate_on_plan: v.optional(
        v.pipe(v.boolean(), v.description('Evaluate policies during the Flow planning process.')),
      ),
      re_evaluate_policies: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Evaluate policies when the Stage is presented to the user.'),
        ),
      ),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      invalid_response_action: v.optional(
        v.pipe(
          InvalidResponseActionEnumSchema,
          v.description(
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
          ),
        ),
      ),
    }),
  )
  .output(FlowStageBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFlowsBindingsFsbUuid = os
  .route({
    method: 'DELETE',
    path: '/flows/bindings/{fsb_uuid}/',
    tags: ['flows'],
    description: 'FlowStageBinding Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      fsb_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFlowsBindingsFsbUuid = os
  .route({
    method: 'PATCH',
    path: '/flows/bindings/{fsb_uuid}/',
    tags: ['flows'],
    description: 'FlowStageBinding Viewset',
  })
  .input(
    v.object({
      fsb_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      target: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      stage: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      evaluate_on_plan: v.optional(
        v.pipe(v.boolean(), v.description('Evaluate policies during the Flow planning process.')),
      ),
      re_evaluate_policies: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Evaluate policies when the Stage is presented to the user.'),
        ),
      ),
      order: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      invalid_response_action: v.optional(
        v.pipe(
          InvalidResponseActionEnumSchema,
          v.description(
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
          ),
        ),
      ),
    }),
  )
  .output(FlowStageBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsBindingsFsbUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/flows/bindings/{fsb_uuid}/used_by/',
    tags: ['flows'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      fsb_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsExecutorFlowSlug = os
  .route({
    method: 'GET',
    path: '/flows/executor/{flow_slug}/',
    tags: ['flows'],
    description: 'Get the next pending challenge from the currently active flow.',
  })
  .input(v.object({ flow_slug: v.string(), query: v.string() }))
  .output(ChallengeTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFlowsExecutorFlowSlug = os
  .route({
    method: 'POST',
    path: '/flows/executor/{flow_slug}/',
    tags: ['flows'],
    description: 'Solve the previously retrieved challenge and advanced to the next stage.',
  })
  .input(v.object({ flow_slug: v.string(), query: v.string() }))
  .output(ChallengeTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInspectorFlowSlug = os
  .route({
    method: 'GET',
    path: '/flows/inspector/{flow_slug}/',
    tags: ['flows'],
    description: 'Get current flow state and record it',
  })
  .input(v.object({ flow_slug: v.string() }))
  .output(FlowInspectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstances = os
  .route({ method: 'GET', path: '/flows/instances/', tags: ['flows'], description: 'Flow Viewset' })
  .input(
    v.object({
      denied_action: v.optional(
        v.pipe(
          DeniedActionEnumSchema,
          v.description('Configure what should happen when a flow denies access to a user.\n\n'),
        ),
      ),
      designation: v.optional(
        v.pipe(
          FlowDesignationEnumSchema,
          v.description(
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
          ),
        ),
      ),
      flow_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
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
      search: v.optional(v.string()),
      slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedFlowListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFlowsInstances = os
  .route({
    method: 'POST',
    path: '/flows/instances/',
    tags: ['flows'],
    description: 'Flow Viewset',
    successStatus: 201,
  })
  .input(FlowRequestSchema)
  .output(FlowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlug = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/',
    tags: ['flows'],
    description: 'Flow Viewset',
  })
  .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
  .output(FlowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFlowsInstancesSlug = os
  .route({
    method: 'PUT',
    path: '/flows/instances/{slug}/',
    tags: ['flows'],
    description: 'Flow Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Visible in the URL.')),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Shown as the Title in Flow pages.'),
      ),
      designation: v.pipe(
        FlowDesignationEnumSchema,
        v.description(
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
        ),
      ),
      background: v.optional(
        v.pipe(v.string(), v.description('Background shown during execution')),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      compatibility_mode: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
          ),
        ),
      ),
      layout: v.optional(FlowLayoutEnumSchema),
      denied_action: v.optional(
        v.pipe(
          DeniedActionEnumSchema,
          v.description('Configure what should happen when a flow denies access to a user.'),
        ),
      ),
      authentication: v.optional(
        v.pipe(
          AuthenticationEnumSchema,
          v.description('Required level of authentication and authorization to access a flow.'),
        ),
      ),
    }),
  )
  .output(FlowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFlowsInstancesSlug = os
  .route({
    method: 'DELETE',
    path: '/flows/instances/{slug}/',
    tags: ['flows'],
    description: 'Flow Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFlowsInstancesSlug = os
  .route({
    method: 'PATCH',
    path: '/flows/instances/{slug}/',
    tags: ['flows'],
    description: 'Flow Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Visible in the URL.')),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Shown as the Title in Flow pages.'),
        ),
      ),
      designation: v.optional(
        v.pipe(
          FlowDesignationEnumSchema,
          v.description(
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
          ),
        ),
      ),
      background: v.optional(
        v.pipe(v.string(), v.description('Background shown during execution')),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      compatibility_mode: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
          ),
        ),
      ),
      layout: v.optional(FlowLayoutEnumSchema),
      denied_action: v.optional(
        v.pipe(
          DeniedActionEnumSchema,
          v.description('Configure what should happen when a flow denies access to a user.'),
        ),
      ),
      authentication: v.optional(
        v.pipe(
          AuthenticationEnumSchema,
          v.description('Required level of authentication and authorization to access a flow.'),
        ),
      ),
    }),
  )
  .output(FlowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlugDiagram = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/diagram/',
    tags: ['flows'],
    description: 'Return the graph of flow with slug `slug`, for the client to render',
  })
  .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
  .output(FlowDiagramSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlugExecute = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/execute/',
    tags: ['flows'],
    description: 'Execute flow for current user',
  })
  .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlugExport = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/export/',
    tags: ['flows'],
    description: 'Export flow to .yaml file',
  })
  .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/used_by/',
    tags: ['flows'],
    description: 'Get a list of all objects that use this object',
  })
  .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFlowsInstancesCacheClear = os
  .route({
    method: 'POST',
    path: '/flows/instances/cache_clear/',
    tags: ['flows'],
    description: 'Clear flow cache',
    successStatus: 204,
    successDescription: 'Successfully cleared cache',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesCacheInfo = os
  .route({
    method: 'GET',
    path: '/flows/instances/cache_info/',
    tags: ['flows'],
    description: 'Info about cached flows',
  })
  .output(CacheSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

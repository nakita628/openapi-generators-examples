import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'evaluate_on_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fsb_uuid?': type('string.uuid'),
      'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
        'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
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
      'pbm_uuid?': type('string.uuid'),
      'policies?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      're_evaluate_policies?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'search?': type('string'),
      'stage?': type('string.uuid'),
      'target?': type('string.uuid'),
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
  .input(type({ fsb_uuid: type('string.uuid') }))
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
    type({
      fsb_uuid: type('string.uuid'),
      target: type('string.uuid'),
      stage: type('string.uuid'),
      'evaluate_on_plan?': type('boolean').describe(
        'Evaluate policies during the Flow planning process.',
      ),
      're_evaluate_policies?': type('boolean').describe(
        'Evaluate policies when the Stage is presented to the user.',
      ),
      order: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
        'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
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
  .input(type({ fsb_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFlowsBindingsFsbUuid = os
  .route({
    method: 'PATCH',
    path: '/flows/bindings/{fsb_uuid}/',
    tags: ['flows'],
    description: 'FlowStageBinding Viewset',
  })
  .input(
    type({
      fsb_uuid: type('string.uuid'),
      'target?': type('string.uuid'),
      'stage?': type('string.uuid'),
      'evaluate_on_plan?': type('boolean').describe(
        'Evaluate policies during the Flow planning process.',
      ),
      're_evaluate_policies?': type('boolean').describe(
        'Evaluate policies when the Stage is presented to the user.',
      ),
      'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
        'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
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
  .input(type({ fsb_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsExecutorFlowSlug = os
  .route({
    method: 'GET',
    path: '/flows/executor/{flow_slug}/',
    tags: ['flows'],
    description: 'Get the next pending challenge from the currently active flow.',
  })
  .input(type({ flow_slug: type('string'), query: type('string') }))
  .output(ChallengeTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFlowsExecutorFlowSlug = os
  .route({
    method: 'POST',
    path: '/flows/executor/{flow_slug}/',
    tags: ['flows'],
    description: 'Solve the previously retrieved challenge and advanced to the next stage.',
  })
  .input(type({ flow_slug: type('string'), query: type('string') }))
  .output(ChallengeTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInspectorFlowSlug = os
  .route({
    method: 'GET',
    path: '/flows/inspector/{flow_slug}/',
    tags: ['flows'],
    description: 'Get current flow state and record it',
  })
  .input(type({ flow_slug: type('string') }))
  .output(FlowInspectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstances = os
  .route({ method: 'GET', path: '/flows/instances/', tags: ['flows'], description: 'Flow Viewset' })
  .input(
    type({
      'denied_action?': DeniedActionEnumSchema.describe(
        'Configure what should happen when a flow denies access to a user.\n\n',
      ),
      'designation?': FlowDesignationEnumSchema.describe(
        'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
      ),
      'flow_uuid?': type('string.uuid'),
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
      'slug?': type('string'),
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
  .input(type({ slug: type('string').describe('Visible in the URL.') }))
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
    type({
      slug: type('string').describe('Visible in the URL.'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      title: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Shown as the Title in Flow pages.'),
      designation: FlowDesignationEnumSchema.describe(
        'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
      ),
      'background?': type('string').describe('Background shown during execution'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'compatibility_mode?': type('boolean').describe(
        'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      ),
      'layout?': FlowLayoutEnumSchema,
      'denied_action?': DeniedActionEnumSchema.describe(
        'Configure what should happen when a flow denies access to a user.',
      ),
      'authentication?': AuthenticationEnumSchema.describe(
        'Required level of authentication and authorization to access a flow.',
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
  .input(type({ slug: type('string').describe('Visible in the URL.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFlowsInstancesSlug = os
  .route({
    method: 'PATCH',
    path: '/flows/instances/{slug}/',
    tags: ['flows'],
    description: 'Flow Viewset',
  })
  .input(
    type({
      slug: type('string').describe('Visible in the URL.'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Shown as the Title in Flow pages.'),
      'designation?': FlowDesignationEnumSchema.describe(
        'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
      ),
      'background?': type('string').describe('Background shown during execution'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'compatibility_mode?': type('boolean').describe(
        'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      ),
      'layout?': FlowLayoutEnumSchema,
      'denied_action?': DeniedActionEnumSchema.describe(
        'Configure what should happen when a flow denies access to a user.',
      ),
      'authentication?': AuthenticationEnumSchema.describe(
        'Required level of authentication and authorization to access a flow.',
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
  .input(type({ slug: type('string').describe('Visible in the URL.') }))
  .output(FlowDiagramSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlugExecute = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/execute/',
    tags: ['flows'],
    description: 'Execute flow for current user',
  })
  .input(type({ slug: type('string').describe('Visible in the URL.') }))
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlugExport = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/export/',
    tags: ['flows'],
    description: 'Export flow to .yaml file',
  })
  .input(type({ slug: type('string').describe('Visible in the URL.') }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/used_by/',
    tags: ['flows'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ slug: type('string').describe('Visible in the URL.') }))
  .output(type(UsedBySchema).array())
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

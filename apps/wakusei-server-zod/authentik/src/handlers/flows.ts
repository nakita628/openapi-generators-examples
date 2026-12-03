import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      evaluate_on_plan: z.stringbool().exactOptional(),
      fsb_uuid: z.uuid().exactOptional(),
      invalid_response_action: InvalidResponseActionEnumSchema.meta({
        description:
          'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
      }).exactOptional(),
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
      pbm_uuid: z.uuid().exactOptional(),
      policies: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      re_evaluate_policies: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      stage: z.uuid().exactOptional(),
      target: z.uuid().exactOptional(),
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
  .input(z.object({ fsb_uuid: z.uuid() }))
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
    z.object({
      fsb_uuid: z.uuid(),
      target: z.uuid(),
      stage: z.uuid(),
      evaluate_on_plan: z
        .boolean()
        .meta({ description: 'Evaluate policies during the Flow planning process.' })
        .exactOptional(),
      re_evaluate_policies: z
        .boolean()
        .meta({ description: 'Evaluate policies when the Stage is presented to the user.' })
        .exactOptional(),
      order: z.int().min(-2147483648).max(2147483647),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      invalid_response_action: InvalidResponseActionEnumSchema.meta({
        description:
          'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
      }).exactOptional(),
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
  .input(z.object({ fsb_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFlowsBindingsFsbUuid = os
  .route({
    method: 'PATCH',
    path: '/flows/bindings/{fsb_uuid}/',
    tags: ['flows'],
    description: 'FlowStageBinding Viewset',
  })
  .input(
    z.object({
      fsb_uuid: z.uuid(),
      target: z.uuid().exactOptional(),
      stage: z.uuid().exactOptional(),
      evaluate_on_plan: z
        .boolean()
        .meta({ description: 'Evaluate policies during the Flow planning process.' })
        .exactOptional(),
      re_evaluate_policies: z
        .boolean()
        .meta({ description: 'Evaluate policies when the Stage is presented to the user.' })
        .exactOptional(),
      order: z.int().min(-2147483648).max(2147483647).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      invalid_response_action: InvalidResponseActionEnumSchema.meta({
        description:
          'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
      }).exactOptional(),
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
  .input(z.object({ fsb_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsExecutorFlowSlug = os
  .route({
    method: 'GET',
    path: '/flows/executor/{flow_slug}/',
    tags: ['flows'],
    description: 'Get the next pending challenge from the currently active flow.',
  })
  .input(z.object({ flow_slug: z.string(), query: z.string() }))
  .output(ChallengeTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFlowsExecutorFlowSlug = os
  .route({
    method: 'POST',
    path: '/flows/executor/{flow_slug}/',
    tags: ['flows'],
    description: 'Solve the previously retrieved challenge and advanced to the next stage.',
  })
  .input(z.object({ flow_slug: z.string(), query: z.string() }))
  .output(ChallengeTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInspectorFlowSlug = os
  .route({
    method: 'GET',
    path: '/flows/inspector/{flow_slug}/',
    tags: ['flows'],
    description: 'Get current flow state and record it',
  })
  .input(z.object({ flow_slug: z.string() }))
  .output(FlowInspectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstances = os
  .route({ method: 'GET', path: '/flows/instances/', tags: ['flows'], description: 'Flow Viewset' })
  .input(
    z.object({
      denied_action: DeniedActionEnumSchema.meta({
        description: 'Configure what should happen when a flow denies access to a user.\n\n',
      }).exactOptional(),
      designation: FlowDesignationEnumSchema.meta({
        description:
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
      }).exactOptional(),
      flow_uuid: z.uuid().exactOptional(),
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
      slug: z.string().exactOptional(),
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
  .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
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
    z.object({
      slug: z.string().meta({ description: 'Visible in the URL.' }),
      name: z.string().min(1),
      title: z.string().min(1).meta({ description: 'Shown as the Title in Flow pages.' }),
      designation: FlowDesignationEnumSchema.meta({
        description:
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
      }),
      background: z
        .string()
        .meta({ description: 'Background shown during execution' })
        .exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      compatibility_mode: z
        .boolean()
        .meta({
          description:
            'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
        })
        .exactOptional(),
      layout: FlowLayoutEnumSchema.exactOptional(),
      denied_action: DeniedActionEnumSchema.meta({
        description: 'Configure what should happen when a flow denies access to a user.',
      }).exactOptional(),
      authentication: AuthenticationEnumSchema.meta({
        description: 'Required level of authentication and authorization to access a flow.',
      }).exactOptional(),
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
  .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFlowsInstancesSlug = os
  .route({
    method: 'PATCH',
    path: '/flows/instances/{slug}/',
    tags: ['flows'],
    description: 'Flow Viewset',
  })
  .input(
    z.object({
      slug: z.string().meta({ description: 'Visible in the URL.' }),
      name: z.string().min(1).exactOptional(),
      title: z
        .string()
        .min(1)
        .meta({ description: 'Shown as the Title in Flow pages.' })
        .exactOptional(),
      designation: FlowDesignationEnumSchema.meta({
        description:
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
      }).exactOptional(),
      background: z
        .string()
        .meta({ description: 'Background shown during execution' })
        .exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      compatibility_mode: z
        .boolean()
        .meta({
          description:
            'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
        })
        .exactOptional(),
      layout: FlowLayoutEnumSchema.exactOptional(),
      denied_action: DeniedActionEnumSchema.meta({
        description: 'Configure what should happen when a flow denies access to a user.',
      }).exactOptional(),
      authentication: AuthenticationEnumSchema.meta({
        description: 'Required level of authentication and authorization to access a flow.',
      }).exactOptional(),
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
  .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
  .output(FlowDiagramSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlugExecute = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/execute/',
    tags: ['flows'],
    description: 'Execute flow for current user',
  })
  .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlugExport = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/export/',
    tags: ['flows'],
    description: 'Export flow to .yaml file',
  })
  .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsInstancesSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/flows/instances/{slug}/used_by/',
    tags: ['flows'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
  .output(z.array(UsedBySchema))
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

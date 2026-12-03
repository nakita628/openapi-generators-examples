import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AgentGrantRequestCreateRequestSchema,
  AgentGrantRequestCreatedSchema,
  GrantRequestCreateRequestSchema,
  GrantRequestSchema,
  LinkSchema,
  NotificationModeEnumSchema,
  PaginatedGrantRequestListSchema,
  PaginatedRequestRuleBindingListSchema,
  PaginatedRequestRuleChildBindingListSchema,
  PaginatedRequestRuleListSchema,
  PolicyEngineModeSchema,
  RequestRuleBindingRequestSchema,
  RequestRuleBindingSchema,
  RequestRuleChildBindingRequestSchema,
  RequestRuleChildBindingSchema,
  RequestRuleRequestSchema,
  RequestRuleSchema,
  RequestStatusSchema,
  UsedBySchema,
} from '../components'

export const getRequestsGrantRequests = os
  .route({ method: 'GET', path: '/requests/grant-requests/', tags: ['requests'] })
  .input(
    z.object({
      agent_owner: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      created_by: z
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
      search: z.string().exactOptional(),
      status: RequestStatusSchema.exactOptional(),
    }),
  )
  .output(PaginatedGrantRequestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequestsGrantRequests = os
  .route({ method: 'POST', path: '/requests/grant-requests/', tags: ['requests'] })
  .input(GrantRequestCreateRequestSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsGrantRequestsUuid = os
  .route({ method: 'GET', path: '/requests/grant-requests/{uuid}/', tags: ['requests'] })
  .input(z.object({ uuid: z.uuid() }))
  .output(GrantRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRequestsGrantRequestsUuid = os
  .route({
    method: 'DELETE',
    path: '/requests/grant-requests/{uuid}/',
    tags: ['requests'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRequestsGrantRequestsUuidFulfill = os
  .route({
    method: 'PATCH',
    path: '/requests/grant-requests/{uuid}/fulfill/',
    tags: ['requests'],
    successStatus: 204,
    successDescription: 'Request fulfilled',
  })
  .input(
    z.object({
      uuid: z.uuid(),
      data: z.record(z.string(), z.any()).exactOptional(),
      status: RequestStatusSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRequestsGrantRequestsUuidRevoke = os
  .route({
    method: 'DELETE',
    path: '/requests/grant-requests/{uuid}/revoke/',
    tags: ['requests'],
    description:
      'Immediately end an active grant. Available to the same reviewers who could\napprove it in the first place.',
    successStatus: 204,
    successDescription: 'Grant revoked',
  })
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequestsGrantRequestsAgent = os
  .route({
    method: 'POST',
    path: '/requests/grant-requests/agent/',
    tags: ['requests'],
    description:
      "Delegate access an agent's owner already holds to the agent, time-boxed. Unlike\n`create` this persists the request directly instead of returning a flow link -- an agent\nauthenticates with an API token and has no browser to run a flow in, so no justification\nis ever collected. That is why the agent may only ask for what its owner already has:\nthe owner's approval is then the whole decision, and no reviewer is asked to judge a\nrequest with nothing in it. The returned `fulfill_url` is what the agent hands to its\nowner so they can act on it.",
    successStatus: 201,
  })
  .input(AgentGrantRequestCreateRequestSchema)
  .output(AgentGrantRequestCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsGrantRequestsPendingReview = os
  .route({
    method: 'GET',
    path: '/requests/grant-requests/pending_review/',
    tags: ['requests'],
    description: 'List pending grant requests the current user is eligible to review.',
  })
  .input(
    z.object({
      agent_owner: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      created_by: z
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
      search: z.string().exactOptional(),
      status: RequestStatusSchema.exactOptional(),
    }),
  )
  .output(PaginatedGrantRequestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsRuleBindings = os
  .route({
    method: 'GET',
    path: '/requests/rule-bindings/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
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
      rule: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
      target: z.uuid().exactOptional(),
    }),
  )
  .output(PaginatedRequestRuleBindingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequestsRuleBindings = os
  .route({
    method: 'POST',
    path: '/requests/rule-bindings/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(RequestRuleBindingRequestSchema)
  .output(RequestRuleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsRuleBindingsUuid = os
  .route({
    method: 'GET',
    path: '/requests/rule-bindings/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(RequestRuleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRequestsRuleBindingsUuid = os
  .route({
    method: 'PUT',
    path: '/requests/rule-bindings/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      uuid: z.uuid(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      rule: z.uuid(),
      target: z.uuid(),
      expiry_pending: z
        .string()
        .min(1)
        .meta({
          description:
            'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
        })
        .exactOptional(),
      expiry_granted_max: z
        .string()
        .min(1)
        .meta({
          description: 'The maximum duration a grant approved against this binding can last.',
        })
        .exactOptional(),
    }),
  )
  .output(RequestRuleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRequestsRuleBindingsUuid = os
  .route({
    method: 'DELETE',
    path: '/requests/rule-bindings/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRequestsRuleBindingsUuid = os
  .route({
    method: 'PATCH',
    path: '/requests/rule-bindings/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      uuid: z.uuid(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      rule: z.uuid().exactOptional(),
      target: z.uuid().exactOptional(),
      expiry_pending: z
        .string()
        .min(1)
        .meta({
          description:
            'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
        })
        .exactOptional(),
      expiry_granted_max: z
        .string()
        .min(1)
        .meta({
          description: 'The maximum duration a grant approved against this binding can last.',
        })
        .exactOptional(),
    }),
  )
  .output(RequestRuleBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsRuleBindingsUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/requests/rule-bindings/{uuid}/used_by/',
    tags: ['requests'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsRuleChildBindings = os
  .route({
    method: 'GET',
    path: '/requests/rule-child-bindings/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      binding: z.uuid().exactOptional(),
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
      target: z.uuid().exactOptional(),
    }),
  )
  .output(PaginatedRequestRuleChildBindingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequestsRuleChildBindings = os
  .route({
    method: 'POST',
    path: '/requests/rule-child-bindings/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(RequestRuleChildBindingRequestSchema)
  .output(RequestRuleChildBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsRuleChildBindingsUuid = os
  .route({
    method: 'GET',
    path: '/requests/rule-child-bindings/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(RequestRuleChildBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRequestsRuleChildBindingsUuid = os
  .route({
    method: 'PUT',
    path: '/requests/rule-child-bindings/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ uuid: z.uuid(), binding: z.uuid(), target: z.uuid() }))
  .output(RequestRuleChildBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRequestsRuleChildBindingsUuid = os
  .route({
    method: 'DELETE',
    path: '/requests/rule-child-bindings/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRequestsRuleChildBindingsUuid = os
  .route({
    method: 'PATCH',
    path: '/requests/rule-child-bindings/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      uuid: z.uuid(),
      binding: z.uuid().exactOptional(),
      target: z.uuid().exactOptional(),
    }),
  )
  .output(RequestRuleChildBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsRuleChildBindingsUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/requests/rule-child-bindings/{uuid}/used_by/',
    tags: ['requests'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsRules = os
  .route({
    method: 'GET',
    path: '/requests/rules/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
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
      pbm_uuid: z.uuid().exactOptional(),
      request_flow__slug: z.string().exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedRequestRuleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequestsRules = os
  .route({
    method: 'POST',
    path: '/requests/rules/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(RequestRuleRequestSchema)
  .output(RequestRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsRulesUuid = os
  .route({
    method: 'GET',
    path: '/requests/rules/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(RequestRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRequestsRulesUuid = os
  .route({
    method: 'PUT',
    path: '/requests/rules/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      uuid: z.uuid(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      name: z.string().min(1),
      notification_transports: z.array(z.uuid()).exactOptional(),
      notification_mode: NotificationModeEnumSchema.exactOptional(),
      min_reviewers: z.int().min(0).max(32767).exactOptional(),
      min_reviewers_is_per_group: z.boolean().exactOptional(),
      request_flow: z.uuid().nullable().exactOptional(),
    }),
  )
  .output(RequestRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRequestsRulesUuid = os
  .route({
    method: 'DELETE',
    path: '/requests/rules/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRequestsRulesUuid = os
  .route({
    method: 'PATCH',
    path: '/requests/rules/{uuid}/',
    tags: ['requests'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      uuid: z.uuid(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      name: z.string().min(1).exactOptional(),
      notification_transports: z.array(z.uuid()).exactOptional(),
      notification_mode: NotificationModeEnumSchema.exactOptional(),
      min_reviewers: z.int().min(0).max(32767).exactOptional(),
      min_reviewers_is_per_group: z.boolean().exactOptional(),
      request_flow: z.uuid().nullable().exactOptional(),
    }),
  )
  .output(RequestRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsRulesUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/requests/rules/{uuid}/used_by/',
    tags: ['requests'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

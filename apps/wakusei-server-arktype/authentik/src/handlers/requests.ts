import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'agent_owner?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_by?': type('string').pipe((data, ctx) => {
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
      'search?': type('string'),
      'status?': RequestStatusSchema,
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
  .input(type({ uuid: type('string.uuid') }))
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      uuid: type('string.uuid'),
      'data?': type({ '[string]': 'unknown' }),
      'status?': RequestStatusSchema,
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      'agent_owner?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_by?': type('string').pipe((data, ctx) => {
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
      'search?': type('string'),
      'status?': RequestStatusSchema,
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
      'rule?': type('string.uuid'),
      'search?': type('string'),
      'target?': type('string.uuid'),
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      uuid: type('string.uuid'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      rule: type('string.uuid'),
      target: type('string.uuid'),
      'expiry_pending?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
        ),
      'expiry_granted_max?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The maximum duration a grant approved against this binding can last.'),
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      uuid: type('string.uuid'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'rule?': type('string.uuid'),
      'target?': type('string.uuid'),
      'expiry_pending?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
        ),
      'expiry_granted_max?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The maximum duration a grant approved against this binding can last.'),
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
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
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
    type({
      'binding?': type('string.uuid'),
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
      'target?': type('string.uuid'),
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
  .input(type({ uuid: type('string.uuid') }))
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
  .input(
    type({ uuid: type('string.uuid'), binding: type('string.uuid'), target: type('string.uuid') }),
  )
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      uuid: type('string.uuid'),
      'binding?': type('string.uuid'),
      'target?': type('string.uuid'),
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
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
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
      'pbm_uuid?': type('string.uuid'),
      'request_flow__slug?': type('string'),
      'search?': type('string'),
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      uuid: type('string.uuid'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'notification_transports?': type('string.uuid[]'),
      'notification_mode?': NotificationModeEnumSchema,
      'min_reviewers?': type('number.integer >= 0 & number.integer <= 32767'),
      'min_reviewers_is_per_group?': type('boolean'),
      'request_flow?': type('string.uuid | null'),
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      uuid: type('string.uuid'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'notification_transports?': type('string.uuid[]'),
      'notification_mode?': NotificationModeEnumSchema,
      'min_reviewers?': type('number.integer >= 0 & number.integer <= 32767'),
      'min_reviewers_is_per_group?': type('boolean'),
      'request_flow?': type('string.uuid | null'),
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
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

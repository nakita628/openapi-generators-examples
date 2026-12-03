import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphGroupLifecyclePolicySchema } from '../components'

export const getGroupLifecyclePolicies = os
  .route({
    method: 'GET',
    path: '/groupLifecyclePolicies',
    tags: ['groupLifecyclePolicies.groupLifecyclePolicy'],
    summary: 'List groupLifecyclePolicies',
    description: 'List all the groupLifecyclePolicies.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'alternateNotificationEmails' | 'alternateNotificationEmails desc' | 'groupLifetimeInDays' | 'groupLifetimeInDays desc' | 'managedGroupTypes' | 'managedGroupTypes desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'alternateNotificationEmails' | 'groupLifetimeInDays' | 'managedGroupTypes'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupLifecyclePolicies = os
  .route({
    method: 'POST',
    path: '/groupLifecyclePolicies',
    tags: ['groupLifecyclePolicies.groupLifecyclePolicy'],
    summary: 'Create groupLifecyclePolicy',
    description: 'Creates a new groupLifecyclePolicy.',
    successStatus: 201,
  })
  .input(MicrosoftGraphGroupLifecyclePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupLifecyclePoliciesCount = os
  .route({
    method: 'GET',
    path: '/groupLifecyclePolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupLifecyclePoliciesGroupLifecyclePolicyId = os
  .route({
    method: 'GET',
    path: '/groupLifecyclePolicies/{groupLifecyclePolicy-id}',
    tags: ['groupLifecyclePolicies.groupLifecyclePolicy'],
    summary: 'Get groupLifecyclePolicy',
    description: 'Retrieve the properties and relationships of a groupLifecyclePolicies object.',
  })
  .input(
    type({
      'groupLifecyclePolicy-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'alternateNotificationEmails' | 'groupLifetimeInDays' | 'managedGroupTypes'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupLifecyclePoliciesGroupLifecyclePolicyId = os
  .route({
    method: 'DELETE',
    path: '/groupLifecyclePolicies/{groupLifecyclePolicy-id}',
    tags: ['groupLifecyclePolicies.groupLifecyclePolicy'],
    summary: 'Delete groupLifecyclePolicy',
    description: 'Delete a groupLifecyclePolicy.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'groupLifecyclePolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupLifecyclePoliciesGroupLifecyclePolicyId = os
  .route({
    method: 'PATCH',
    path: '/groupLifecyclePolicies/{groupLifecyclePolicy-id}',
    tags: ['groupLifecyclePolicies.groupLifecyclePolicy'],
    summary: 'Update groupLifecyclePolicy',
    description:
      'Update the properties of a groupLifecyclePolicygroupLifecyclePolicy resource type object.',
  })
  .input(type({ 'groupLifecyclePolicy-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphAddGroup = os
  .route({
    method: 'POST',
    path: '/groupLifecyclePolicies/{groupLifecyclePolicy-id}/microsoft.graph.addGroup',
    tags: ['groupLifecyclePolicies.Actions'],
    summary: 'Invoke action addGroup',
    successStatus: 201,
  })
  .input(type({ 'groupLifecyclePolicy-id': type('string'), 'groupId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphRemoveGroup = os
  .route({
    method: 'POST',
    path: '/groupLifecyclePolicies/{groupLifecyclePolicy-id}/microsoft.graph.removeGroup',
    tags: ['groupLifecyclePolicies.Actions'],
    summary: 'Invoke action removeGroup',
    successStatus: 201,
  })
  .input(type({ 'groupLifecyclePolicy-id': type('string'), 'groupId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

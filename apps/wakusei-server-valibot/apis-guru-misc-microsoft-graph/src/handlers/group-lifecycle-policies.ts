import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'alternateNotificationEmails',
              'alternateNotificationEmails desc',
              'groupLifetimeInDays',
              'groupLifetimeInDays desc',
              'managedGroupTypes',
              'managedGroupTypes desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'alternateNotificationEmails',
              'groupLifetimeInDays',
              'managedGroupTypes',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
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
    v.object({
      'groupLifecyclePolicy-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'alternateNotificationEmails',
              'groupLifetimeInDays',
              'managedGroupTypes',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'groupLifecyclePolicy-id': v.string() }))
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
  .input(v.object({ 'groupLifecyclePolicy-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphAddGroup = os
  .route({
    method: 'POST',
    path: '/groupLifecyclePolicies/{groupLifecyclePolicy-id}/microsoft.graph.addGroup',
    tags: ['groupLifecyclePolicies.Actions'],
    summary: 'Invoke action addGroup',
    successStatus: 201,
  })
  .input(v.object({ 'groupLifecyclePolicy-id': v.string(), groupId: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphRemoveGroup = os
  .route({
    method: 'POST',
    path: '/groupLifecyclePolicies/{groupLifecyclePolicy-id}/microsoft.graph.removeGroup',
    tags: ['groupLifecyclePolicies.Actions'],
    summary: 'Invoke action removeGroup',
    successStatus: 201,
  })
  .input(v.object({ 'groupLifecyclePolicy-id': v.string(), groupId: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

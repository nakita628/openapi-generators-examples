import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'alternateNotificationEmails',
                  'alternateNotificationEmails desc',
                  'groupLifetimeInDays',
                  'groupLifetimeInDays desc',
                  'managedGroupTypes',
                  'managedGroupTypes desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'alternateNotificationEmails',
                  'groupLifetimeInDays',
                  'managedGroupTypes',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
    z.object({
      'groupLifecyclePolicy-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'alternateNotificationEmails',
                  'groupLifetimeInDays',
                  'managedGroupTypes',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'groupLifecyclePolicy-id': z.string() }))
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
  .input(z.object({ 'groupLifecyclePolicy-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphAddGroup = os
  .route({
    method: 'POST',
    path: '/groupLifecyclePolicies/{groupLifecyclePolicy-id}/microsoft.graph.addGroup',
    tags: ['groupLifecyclePolicies.Actions'],
    summary: 'Invoke action addGroup',
    successStatus: 201,
  })
  .input(z.object({ 'groupLifecyclePolicy-id': z.string(), groupId: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphRemoveGroup = os
  .route({
    method: 'POST',
    path: '/groupLifecyclePolicies/{groupLifecyclePolicy-id}/microsoft.graph.removeGroup',
    tags: ['groupLifecyclePolicies.Actions'],
    summary: 'Invoke action removeGroup',
    successStatus: 201,
  })
  .input(z.object({ 'groupLifecyclePolicy-id': z.string(), groupId: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

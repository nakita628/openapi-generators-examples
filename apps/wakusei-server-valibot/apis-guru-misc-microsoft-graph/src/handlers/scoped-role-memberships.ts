import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphScopedRoleMembershipSchema } from '../components'

export const getScopedRoleMemberships = os
  .route({
    method: 'GET',
    path: '/scopedRoleMemberships',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Get entities from scopedRoleMemberships',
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
              'administrativeUnitId',
              'administrativeUnitId desc',
              'roleId',
              'roleId desc',
              'roleMemberInfo',
              'roleMemberInfo desc',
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
          v.array(v.picklist(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo'])),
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

export const postScopedRoleMemberships = os
  .route({
    method: 'POST',
    path: '/scopedRoleMemberships',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Add new entity to scopedRoleMemberships',
    successStatus: 201,
  })
  .input(MicrosoftGraphScopedRoleMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScopedRoleMembershipsCount = os
  .route({
    method: 'GET',
    path: '/scopedRoleMemberships/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScopedRoleMembershipsScopedRoleMembershipId = os
  .route({
    method: 'GET',
    path: '/scopedRoleMemberships/{scopedRoleMembership-id}',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Get entity from scopedRoleMemberships by key',
  })
  .input(
    v.object({
      'scopedRoleMembership-id': v.string(),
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
          v.array(v.picklist(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo'])),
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

export const deleteScopedRoleMembershipsScopedRoleMembershipId = os
  .route({
    method: 'DELETE',
    path: '/scopedRoleMemberships/{scopedRoleMembership-id}',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Delete entity from scopedRoleMemberships',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'scopedRoleMembership-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScopedRoleMembershipsScopedRoleMembershipId = os
  .route({
    method: 'PATCH',
    path: '/scopedRoleMemberships/{scopedRoleMembership-id}',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Update entity in scopedRoleMemberships',
  })
  .input(v.object({ 'scopedRoleMembership-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

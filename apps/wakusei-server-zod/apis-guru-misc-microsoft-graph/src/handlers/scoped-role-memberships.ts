import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphScopedRoleMembershipSchema } from '../components'

export const getScopedRoleMemberships = os
  .route({
    method: 'GET',
    path: '/scopedRoleMemberships',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Get entities from scopedRoleMemberships',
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
                  'administrativeUnitId',
                  'administrativeUnitId desc',
                  'roleId',
                  'roleId desc',
                  'roleMemberInfo',
                  'roleMemberInfo desc',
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
              .array(z.enum(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo']))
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScopedRoleMembershipsScopedRoleMembershipId = os
  .route({
    method: 'GET',
    path: '/scopedRoleMemberships/{scopedRoleMembership-id}',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Get entity from scopedRoleMemberships by key',
  })
  .input(
    z.object({
      'scopedRoleMembership-id': z.string(),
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
              .array(z.enum(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo']))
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

export const deleteScopedRoleMembershipsScopedRoleMembershipId = os
  .route({
    method: 'DELETE',
    path: '/scopedRoleMemberships/{scopedRoleMembership-id}',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Delete entity from scopedRoleMemberships',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'scopedRoleMembership-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScopedRoleMembershipsScopedRoleMembershipId = os
  .route({
    method: 'PATCH',
    path: '/scopedRoleMemberships/{scopedRoleMembership-id}',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Update entity in scopedRoleMemberships',
  })
  .input(z.object({ 'scopedRoleMembership-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

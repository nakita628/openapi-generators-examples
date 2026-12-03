import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphScopedRoleMembershipSchema } from '../components'

export const getScopedRoleMemberships = os
  .route({
    method: 'GET',
    path: '/scopedRoleMemberships',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Get entities from scopedRoleMemberships',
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
            "'id' | 'id desc' | 'administrativeUnitId' | 'administrativeUnitId desc' | 'roleId' | 'roleId desc' | 'roleMemberInfo' | 'roleMemberInfo desc'",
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
          type("'id' | 'administrativeUnitId' | 'roleId' | 'roleMemberInfo'")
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScopedRoleMembershipsScopedRoleMembershipId = os
  .route({
    method: 'GET',
    path: '/scopedRoleMemberships/{scopedRoleMembership-id}',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Get entity from scopedRoleMemberships by key',
  })
  .input(
    type({
      'scopedRoleMembership-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'administrativeUnitId' | 'roleId' | 'roleMemberInfo'")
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

export const deleteScopedRoleMembershipsScopedRoleMembershipId = os
  .route({
    method: 'DELETE',
    path: '/scopedRoleMemberships/{scopedRoleMembership-id}',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Delete entity from scopedRoleMemberships',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'scopedRoleMembership-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScopedRoleMembershipsScopedRoleMembershipId = os
  .route({
    method: 'PATCH',
    path: '/scopedRoleMemberships/{scopedRoleMembership-id}',
    tags: ['scopedRoleMemberships.scopedRoleMembership'],
    summary: 'Update entity in scopedRoleMemberships',
  })
  .input(type({ 'scopedRoleMembership-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

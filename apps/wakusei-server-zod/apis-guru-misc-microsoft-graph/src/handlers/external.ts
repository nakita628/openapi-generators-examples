import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphExternalConnectorsExternalConnectionSchema,
  MicrosoftGraphExternalConnectorsExternalSchema,
} from '../components'

export const getExternal = os
  .route({ method: 'GET', path: '/external', tags: ['external.external'], summary: 'Get external' })
  .input(
    z.object({
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('connections')).refine((val) => new Set(val).size === val.length),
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
            z.array(z.enum(['*', 'connections'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternal = os
  .route({
    method: 'PATCH',
    path: '/external',
    tags: ['external.external'],
    summary: 'Update external',
  })
  .input(MicrosoftGraphExternalConnectorsExternalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnections = os
  .route({
    method: 'GET',
    path: '/external/connections',
    tags: ['external.externalConnection'],
    summary: 'List externalConnections',
    description: 'Get a list of the externalConnection objects and their properties.',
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
                  'configuration',
                  'configuration desc',
                  'description',
                  'description desc',
                  'name',
                  'name desc',
                  'state',
                  'state desc',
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
                  'configuration',
                  'description',
                  'name',
                  'state',
                  'groups',
                  'items',
                  'operations',
                  'schema',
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
            z
              .array(z.enum(['*', 'groups', 'items', 'operations', 'schema']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExternalConnections = os
  .route({
    method: 'POST',
    path: '/external/connections',
    tags: ['external.externalConnection'],
    summary: 'Create externalConnection',
    description: 'Create a new externalConnection object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsCount = os
  .route({
    method: 'GET',
    path: '/external/connections/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionId = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}',
    tags: ['external.externalConnection'],
    summary: 'Get connections from external',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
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
                  'configuration',
                  'description',
                  'name',
                  'state',
                  'groups',
                  'items',
                  'operations',
                  'schema',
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
            z
              .array(z.enum(['*', 'groups', 'items', 'operations', 'schema']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExternalConnectionsExternalConnectionId = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property connections for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property connections in external',
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroups = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups',
    tags: ['external.externalConnection'],
    summary: 'Get groups from external',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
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
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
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
              .array(z.enum(['id', 'description', 'displayName', 'members']))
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
            z.array(z.enum(['*', 'members'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExternalConnectionsExternalConnectionIdGroups = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/groups',
    tags: ['external.externalConnection'],
    summary: 'Create externalGroup',
    description: 'Create a new externalGroup object.',
    successStatus: 201,
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroupsCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['external.externalConnection'],
    summary: 'Get groups from external',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      'externalGroup-id': z.string(),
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
              .array(z.enum(['id', 'description', 'displayName', 'members']))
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
            z.array(z.enum(['*', 'members'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property groups for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'externalGroup-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property groups in external',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'externalGroup-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}/members',
    tags: ['external.externalConnection'],
    summary: 'Get members from external',
    description:
      'A member added to an externalGroup. You can add Azure Active Directory users, Azure Active Directory groups, or an externalGroup as members.',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      'externalGroup-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'type', 'type desc']))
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
            z.array(z.enum(['id', 'type'])).refine((val) => new Set(val).size === val.length),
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

export const postExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}/members',
    tags: ['external.externalConnection'],
    summary: 'Create identity',
    description: 'Create an identity resource for a new member in an externalGroup.',
    successStatus: 201,
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'externalGroup-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}/members/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      'externalGroup-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}/members/{identity-id}',
    tags: ['external.externalConnection'],
    summary: 'Get members from external',
    description:
      'A member added to an externalGroup. You can add Azure Active Directory users, Azure Active Directory groups, or an externalGroup as members.',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      'externalGroup-id': z.string(),
      'identity-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['id', 'type'])).refine((val) => new Set(val).size === val.length),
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

export const deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId =
  os
    .route({
      method: 'DELETE',
      path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}/members/{identity-id}',
      tags: ['external.externalConnection'],
      summary: 'Delete navigation property members for external',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'externalConnection-id': z.string(),
        'externalGroup-id': z.string(),
        'identity-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}/members/{identity-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property members in external',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      'externalGroup-id': z.string(),
      'identity-id': z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdItems = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/items',
    tags: ['external.externalConnection'],
    summary: 'Get items from external',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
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
                  'acl',
                  'acl desc',
                  'content',
                  'content desc',
                  'properties',
                  'properties desc',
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
              .array(z.enum(['id', 'acl', 'content', 'properties']))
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

export const postExternalConnectionsExternalConnectionIdItems = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/items',
    tags: ['external.externalConnection'],
    summary: 'Create new navigation property to items for external',
    successStatus: 201,
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdItemsCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/items/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['external.externalConnection'],
    summary: 'Get items from external',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      'externalItem-id': z.string(),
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
              .array(z.enum(['id', 'acl', 'content', 'properties']))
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

export const deleteExternalConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property items for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'externalItem-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property items in external',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'externalItem-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/operations',
    tags: ['external.externalConnection'],
    summary: 'Get operations from external',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'error', 'error desc', 'status', 'status desc']))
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
              .array(z.enum(['id', 'error', 'status']))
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

export const postExternalConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/operations',
    tags: ['external.externalConnection'],
    summary: 'Create new navigation property to operations for external',
    successStatus: 201,
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdOperationsCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/operations/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['external.externalConnection'],
    summary: 'Get operations from external',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      'connectionOperation-id': z.string(),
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
              .array(z.enum(['id', 'error', 'status']))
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

export const deleteExternalConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property operations for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'connectionOperation-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property operations in external',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'connectionOperation-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/schema',
    tags: ['external.externalConnection'],
    summary: 'Get schema',
    description: 'Read the properties and relationships of a schema object.',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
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
              .array(z.enum(['id', 'baseType', 'properties']))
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

export const deleteExternalConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/schema',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property schema for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/schema',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property schema in external',
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

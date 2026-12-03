import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphExternalConnectorsExternalConnectionSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['connections.externalConnection'],
    summary: 'Get entities from connections',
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

export const postConnections = os
  .route({
    method: 'POST',
    path: '/connections',
    tags: ['connections.externalConnection'],
    summary: 'Add new entity to connections',
    successStatus: 201,
  })
  .input(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsCount = os
  .route({ method: 'GET', path: '/connections/$count', summary: 'Get the number of the resource' })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionId = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}',
    tags: ['connections.externalConnection'],
    summary: 'Get entity from connections by key',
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

export const deleteConnectionsExternalConnectionId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}',
    tags: ['connections.externalConnection'],
    summary: 'Delete entity from connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}',
    tags: ['connections.externalConnection'],
    summary: 'Update entity in connections',
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdGroups = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups',
    tags: ['connections.externalGroup'],
    summary: 'Get groups from connections',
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

export const postConnectionsExternalConnectionIdGroups = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/groups',
    tags: ['connections.externalGroup'],
    summary: 'Create externalGroup',
    description: 'Create a new externalGroup object.',
    successStatus: 201,
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdGroupsCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups/$count',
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

export const getConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['connections.externalGroup'],
    summary: 'Get groups from connections',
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

export const deleteConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['connections.externalGroup'],
    summary: 'Delete navigation property groups for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'externalGroup-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['connections.externalGroup'],
    summary: 'Update the navigation property groups in connections',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'externalGroup-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdGroupsExternalGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}/members',
    tags: ['connections.externalGroup'],
    summary: 'Get members from connections',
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

export const postConnectionsExternalConnectionIdGroupsExternalGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}/members',
    tags: ['connections.externalGroup'],
    summary: 'Create identity',
    description: 'Create an identity resource for a new member in an externalGroup.',
    successStatus: 201,
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'externalGroup-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}/members/$count',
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

export const getConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}/members/{identity-id}',
    tags: ['connections.externalGroup'],
    summary: 'Get members from connections',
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

export const deleteConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}/members/{identity-id}',
    tags: ['connections.externalGroup'],
    summary: 'Delete navigation property members for connections',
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

export const patchConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}/members/{identity-id}',
    tags: ['connections.externalGroup'],
    summary: 'Update the navigation property members in connections',
  })
  .input(
    z.object({
      'externalConnection-id': z.string(),
      'externalGroup-id': z.string(),
      'identity-id': z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdItems = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/items',
    tags: ['connections.externalItem'],
    summary: 'Get items from connections',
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

export const postConnectionsExternalConnectionIdItems = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/items',
    tags: ['connections.externalItem'],
    summary: 'Create new navigation property to items for connections',
    successStatus: 201,
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdItemsCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/items/$count',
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

export const getConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['connections.externalItem'],
    summary: 'Get items from connections',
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

export const deleteConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['connections.externalItem'],
    summary: 'Delete navigation property items for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'externalItem-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['connections.externalItem'],
    summary: 'Update the navigation property items in connections',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'externalItem-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/operations',
    tags: ['connections.connectionOperation'],
    summary: 'Get operations from connections',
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

export const postConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/operations',
    tags: ['connections.connectionOperation'],
    summary: 'Create new navigation property to operations for connections',
    successStatus: 201,
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdOperationsCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/operations/$count',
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

export const getConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['connections.connectionOperation'],
    summary: 'Get operations from connections',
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

export const deleteConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['connections.connectionOperation'],
    summary: 'Delete navigation property operations for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'connectionOperation-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['connections.connectionOperation'],
    summary: 'Update the navigation property operations in connections',
  })
  .input(z.object({ 'externalConnection-id': z.string(), 'connectionOperation-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/schema',
    tags: ['connections.schema'],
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

export const deleteConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/schema',
    tags: ['connections.schema'],
    summary: 'Delete navigation property schema for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/schema',
    tags: ['connections.schema'],
    summary: 'Update the navigation property schema in connections',
  })
  .input(z.object({ 'externalConnection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

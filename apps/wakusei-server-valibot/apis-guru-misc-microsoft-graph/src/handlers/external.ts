import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphExternalConnectorsExternalConnectionSchema,
  MicrosoftGraphExternalConnectorsExternalSchema,
} from '../components'

export const getExternal = os
  .route({ method: 'GET', path: '/external', tags: ['external.external'], summary: 'Get external' })
  .input(
    v.object({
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
          v.array(v.literal('connections')),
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
          v.array(v.picklist(['*', 'connections'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
              'configuration',
              'configuration desc',
              'description',
              'description desc',
              'name',
              'name desc',
              'state',
              'state desc',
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
              'configuration',
              'description',
              'name',
              'state',
              'groups',
              'items',
              'operations',
              'schema',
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
          v.array(v.picklist(['*', 'groups', 'items', 'operations', 'schema'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionId = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}',
    tags: ['external.externalConnection'],
    summary: 'Get connections from external',
  })
  .input(
    v.object({
      'externalConnection-id': v.string(),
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
              'configuration',
              'description',
              'name',
              'state',
              'groups',
              'items',
              'operations',
              'schema',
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
          v.array(v.picklist(['*', 'groups', 'items', 'operations', 'schema'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property connections in external',
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroups = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups',
    tags: ['external.externalConnection'],
    summary: 'Get groups from external',
  })
  .input(
    v.object({
      'externalConnection-id': v.string(),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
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
          v.array(v.picklist(['id', 'description', 'displayName', 'members'])),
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
          v.array(v.picklist(['*', 'members'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroupsCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'externalConnection-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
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
    v.object({
      'externalConnection-id': v.string(),
      'externalGroup-id': v.string(),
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
          v.array(v.picklist(['id', 'description', 'displayName', 'members'])),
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
          v.array(v.picklist(['*', 'members'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
  .input(v.object({ 'externalConnection-id': v.string(), 'externalGroup-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property groups in external',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'externalGroup-id': v.string() }))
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
    v.object({
      'externalConnection-id': v.string(),
      'externalGroup-id': v.string(),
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
          v.array(v.picklist(['id', 'id desc', 'type', 'type desc'])),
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
          v.array(v.picklist(['id', 'type'])),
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

export const postExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}/members',
    tags: ['external.externalConnection'],
    summary: 'Create identity',
    description: 'Create an identity resource for a new member in an externalGroup.',
    successStatus: 201,
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'externalGroup-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}/members/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'externalConnection-id': v.string(),
      'externalGroup-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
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
    v.object({
      'externalConnection-id': v.string(),
      'externalGroup-id': v.string(),
      'identity-id': v.string(),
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
          v.array(v.picklist(['id', 'type'])),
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
      v.object({
        'externalConnection-id': v.string(),
        'externalGroup-id': v.string(),
        'identity-id': v.string(),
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
    v.object({
      'externalConnection-id': v.string(),
      'externalGroup-id': v.string(),
      'identity-id': v.string(),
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
    v.object({
      'externalConnection-id': v.string(),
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
              'acl',
              'acl desc',
              'content',
              'content desc',
              'properties',
              'properties desc',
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
          v.array(v.picklist(['id', 'acl', 'content', 'properties'])),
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

export const postExternalConnectionsExternalConnectionIdItems = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/items',
    tags: ['external.externalConnection'],
    summary: 'Create new navigation property to items for external',
    successStatus: 201,
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdItemsCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/items/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'externalConnection-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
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
    v.object({
      'externalConnection-id': v.string(),
      'externalItem-id': v.string(),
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
          v.array(v.picklist(['id', 'acl', 'content', 'properties'])),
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

export const deleteExternalConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property items for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'externalItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property items in external',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'externalItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/operations',
    tags: ['external.externalConnection'],
    summary: 'Get operations from external',
  })
  .input(
    v.object({
      'externalConnection-id': v.string(),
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
          v.array(v.picklist(['id', 'id desc', 'error', 'error desc', 'status', 'status desc'])),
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
          v.array(v.picklist(['id', 'error', 'status'])),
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

export const postExternalConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/operations',
    tags: ['external.externalConnection'],
    summary: 'Create new navigation property to operations for external',
    successStatus: 201,
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdOperationsCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/operations/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'externalConnection-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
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
    v.object({
      'externalConnection-id': v.string(),
      'connectionOperation-id': v.string(),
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
          v.array(v.picklist(['id', 'error', 'status'])),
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

export const deleteExternalConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property operations for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'connectionOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property operations in external',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'connectionOperation-id': v.string() }))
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
    v.object({
      'externalConnection-id': v.string(),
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
          v.array(v.picklist(['id', 'baseType', 'properties'])),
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

export const deleteExternalConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/schema',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property schema for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/schema',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property schema in external',
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

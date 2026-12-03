import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphExternalConnectorsExternalConnectionSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['connections.externalConnection'],
    summary: 'Get entities from connections',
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionId = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}',
    tags: ['connections.externalConnection'],
    summary: 'Get entity from connections by key',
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

export const deleteConnectionsExternalConnectionId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}',
    tags: ['connections.externalConnection'],
    summary: 'Delete entity from connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}',
    tags: ['connections.externalConnection'],
    summary: 'Update entity in connections',
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdGroups = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups',
    tags: ['connections.externalGroup'],
    summary: 'Get groups from connections',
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

export const postConnectionsExternalConnectionIdGroups = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/groups',
    tags: ['connections.externalGroup'],
    summary: 'Create externalGroup',
    description: 'Create a new externalGroup object.',
    successStatus: 201,
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdGroupsCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups/$count',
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

export const getConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['connections.externalGroup'],
    summary: 'Get groups from connections',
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

export const deleteConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['connections.externalGroup'],
    summary: 'Delete navigation property groups for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'externalGroup-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['connections.externalGroup'],
    summary: 'Update the navigation property groups in connections',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'externalGroup-id': v.string() }))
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

export const postConnectionsExternalConnectionIdGroupsExternalGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}/members',
    tags: ['connections.externalGroup'],
    summary: 'Create identity',
    description: 'Create an identity resource for a new member in an externalGroup.',
    successStatus: 201,
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'externalGroup-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}/members/$count',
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
    v.object({
      'externalConnection-id': v.string(),
      'externalGroup-id': v.string(),
      'identity-id': v.string(),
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
    v.object({
      'externalConnection-id': v.string(),
      'externalGroup-id': v.string(),
      'identity-id': v.string(),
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

export const postConnectionsExternalConnectionIdItems = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/items',
    tags: ['connections.externalItem'],
    summary: 'Create new navigation property to items for connections',
    successStatus: 201,
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdItemsCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/items/$count',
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

export const getConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['connections.externalItem'],
    summary: 'Get items from connections',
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

export const deleteConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['connections.externalItem'],
    summary: 'Delete navigation property items for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'externalItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['connections.externalItem'],
    summary: 'Update the navigation property items in connections',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'externalItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/operations',
    tags: ['connections.connectionOperation'],
    summary: 'Get operations from connections',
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

export const postConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/operations',
    tags: ['connections.connectionOperation'],
    summary: 'Create new navigation property to operations for connections',
    successStatus: 201,
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdOperationsCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/operations/$count',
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

export const getConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['connections.connectionOperation'],
    summary: 'Get operations from connections',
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

export const deleteConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['connections.connectionOperation'],
    summary: 'Delete navigation property operations for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'connectionOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['connections.connectionOperation'],
    summary: 'Update the navigation property operations in connections',
  })
  .input(v.object({ 'externalConnection-id': v.string(), 'connectionOperation-id': v.string() }))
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

export const deleteConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/schema',
    tags: ['connections.schema'],
    summary: 'Delete navigation property schema for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/schema',
    tags: ['connections.schema'],
    summary: 'Update the navigation property schema in connections',
  })
  .input(v.object({ 'externalConnection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphExternalConnectorsExternalConnectionSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['connections.externalConnection'],
    summary: 'Get entities from connections',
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
            "'id' | 'id desc' | 'configuration' | 'configuration desc' | 'description' | 'description desc' | 'name' | 'name desc' | 'state' | 'state desc'",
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
          type(
            "'id' | 'configuration' | 'description' | 'name' | 'state' | 'groups' | 'items' | 'operations' | 'schema'",
          )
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
          type("'*' | 'groups' | 'items' | 'operations' | 'schema'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionId = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}',
    tags: ['connections.externalConnection'],
    summary: 'Get entity from connections by key',
  })
  .input(
    type({
      'externalConnection-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'configuration' | 'description' | 'name' | 'state' | 'groups' | 'items' | 'operations' | 'schema'",
          )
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
          type("'*' | 'groups' | 'items' | 'operations' | 'schema'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}',
    tags: ['connections.externalConnection'],
    summary: 'Update entity in connections',
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdGroups = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups',
    tags: ['connections.externalGroup'],
    summary: 'Get groups from connections',
  })
  .input(
    type({
      'externalConnection-id': type('string'),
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
            "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc'",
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
          type("'id' | 'description' | 'displayName' | 'members'")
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
          type("'*' | 'members'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdGroupsCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'externalConnection-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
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
    type({
      'externalConnection-id': type('string'),
      'externalGroup-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'description' | 'displayName' | 'members'")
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
          type("'*' | 'members'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'externalConnection-id': type('string'), 'externalGroup-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['connections.externalGroup'],
    summary: 'Update the navigation property groups in connections',
  })
  .input(type({ 'externalConnection-id': type('string'), 'externalGroup-id': type('string') }))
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
    type({
      'externalConnection-id': type('string'),
      'externalGroup-id': type('string'),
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
          type("'id' | 'id desc' | 'type' | 'type desc'")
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
          type("'id' | 'type'")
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

export const postConnectionsExternalConnectionIdGroupsExternalGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}/members',
    tags: ['connections.externalGroup'],
    summary: 'Create identity',
    description: 'Create an identity resource for a new member in an externalGroup.',
    successStatus: 201,
  })
  .input(type({ 'externalConnection-id': type('string'), 'externalGroup-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/groups/{externalGroup-id}/members/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'externalConnection-id': type('string'),
      'externalGroup-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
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
    type({
      'externalConnection-id': type('string'),
      'externalGroup-id': type('string'),
      'identity-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'type'")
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
    type({
      'externalConnection-id': type('string'),
      'externalGroup-id': type('string'),
      'identity-id': type('string'),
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
    type({
      'externalConnection-id': type('string'),
      'externalGroup-id': type('string'),
      'identity-id': type('string'),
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
    type({
      'externalConnection-id': type('string'),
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
            "'id' | 'id desc' | 'acl' | 'acl desc' | 'content' | 'content desc' | 'properties' | 'properties desc'",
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
          type("'id' | 'acl' | 'content' | 'properties'")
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

export const postConnectionsExternalConnectionIdItems = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/items',
    tags: ['connections.externalItem'],
    summary: 'Create new navigation property to items for connections',
    successStatus: 201,
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdItemsCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/items/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'externalConnection-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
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
    type({
      'externalConnection-id': type('string'),
      'externalItem-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'acl' | 'content' | 'properties'")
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

export const deleteConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['connections.externalItem'],
    summary: 'Delete navigation property items for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'externalConnection-id': type('string'), 'externalItem-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['connections.externalItem'],
    summary: 'Update the navigation property items in connections',
  })
  .input(type({ 'externalConnection-id': type('string'), 'externalItem-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/operations',
    tags: ['connections.connectionOperation'],
    summary: 'Get operations from connections',
  })
  .input(
    type({
      'externalConnection-id': type('string'),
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
          type("'id' | 'id desc' | 'error' | 'error desc' | 'status' | 'status desc'")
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
          type("'id' | 'error' | 'status'")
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

export const postConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'POST',
    path: '/connections/{externalConnection-id}/operations',
    tags: ['connections.connectionOperation'],
    summary: 'Create new navigation property to operations for connections',
    successStatus: 201,
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsExternalConnectionIdOperationsCount = os
  .route({
    method: 'GET',
    path: '/connections/{externalConnection-id}/operations/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'externalConnection-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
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
    type({
      'externalConnection-id': type('string'),
      'connectionOperation-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'error' | 'status'")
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

export const deleteConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['connections.connectionOperation'],
    summary: 'Delete navigation property operations for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({ 'externalConnection-id': type('string'), 'connectionOperation-id': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['connections.connectionOperation'],
    summary: 'Update the navigation property operations in connections',
  })
  .input(
    type({ 'externalConnection-id': type('string'), 'connectionOperation-id': type('string') }),
  )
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
    type({
      'externalConnection-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'baseType' | 'properties'")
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

export const deleteConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'DELETE',
    path: '/connections/{externalConnection-id}/schema',
    tags: ['connections.schema'],
    summary: 'Delete navigation property schema for connections',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'PATCH',
    path: '/connections/{externalConnection-id}/schema',
    tags: ['connections.schema'],
    summary: 'Update the navigation property schema in connections',
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

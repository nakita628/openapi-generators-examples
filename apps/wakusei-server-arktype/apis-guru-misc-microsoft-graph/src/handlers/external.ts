import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphExternalConnectorsExternalConnectionSchema,
  MicrosoftGraphExternalConnectorsExternalSchema,
} from '../components'

export const getExternal = os
  .route({ method: 'GET', path: '/external', tags: ['external.external'], summary: 'Get external' })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'connections'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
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
          type("'*' | 'connections'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionId = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}',
    tags: ['external.externalConnection'],
    summary: 'Get connections from external',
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

export const deleteExternalConnectionsExternalConnectionId = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property connections for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property connections in external',
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroups = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups',
    tags: ['external.externalConnection'],
    summary: 'Get groups from external',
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

export const postExternalConnectionsExternalConnectionIdGroups = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/groups',
    tags: ['external.externalConnection'],
    summary: 'Create externalGroup',
    description: 'Create a new externalGroup object.',
    successStatus: 201,
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroupsCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups/$count',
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

export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['external.externalConnection'],
    summary: 'Get groups from external',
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

export const deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property groups for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'externalConnection-id': type('string'), 'externalGroup-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdGroupsExternalGroupId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property groups in external',
  })
  .input(type({ 'externalConnection-id': type('string'), 'externalGroup-id': type('string') }))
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

export const postExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}/members',
    tags: ['external.externalConnection'],
    summary: 'Create identity',
    description: 'Create an identity resource for a new member in an externalGroup.',
    successStatus: 201,
  })
  .input(type({ 'externalConnection-id': type('string'), 'externalGroup-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/groups/{externalGroup-id}/members/$count',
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
      type({
        'externalConnection-id': type('string'),
        'externalGroup-id': type('string'),
        'identity-id': type('string'),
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
    type({
      'externalConnection-id': type('string'),
      'externalGroup-id': type('string'),
      'identity-id': type('string'),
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

export const postExternalConnectionsExternalConnectionIdItems = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/items',
    tags: ['external.externalConnection'],
    summary: 'Create new navigation property to items for external',
    successStatus: 201,
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdItemsCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/items/$count',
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

export const getExternalConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['external.externalConnection'],
    summary: 'Get items from external',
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

export const deleteExternalConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property items for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'externalConnection-id': type('string'), 'externalItem-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdItemsExternalItemId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/items/{externalItem-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property items in external',
  })
  .input(type({ 'externalConnection-id': type('string'), 'externalItem-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/operations',
    tags: ['external.externalConnection'],
    summary: 'Get operations from external',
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

export const postExternalConnectionsExternalConnectionIdOperations = os
  .route({
    method: 'POST',
    path: '/external/connections/{externalConnection-id}/operations',
    tags: ['external.externalConnection'],
    summary: 'Create new navigation property to operations for external',
    successStatus: 201,
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalConnectionsExternalConnectionIdOperationsCount = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/operations/$count',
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

export const getExternalConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'GET',
    path: '/external/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['external.externalConnection'],
    summary: 'Get operations from external',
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

export const deleteExternalConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property operations for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({ 'externalConnection-id': type('string'), 'connectionOperation-id': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdOperationsConnectionOperationId = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/operations/{connectionOperation-id}',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property operations in external',
  })
  .input(
    type({ 'externalConnection-id': type('string'), 'connectionOperation-id': type('string') }),
  )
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

export const deleteExternalConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'DELETE',
    path: '/external/connections/{externalConnection-id}/schema',
    tags: ['external.externalConnection'],
    summary: 'Delete navigation property schema for external',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalConnectionsExternalConnectionIdSchema = os
  .route({
    method: 'PATCH',
    path: '/external/connections/{externalConnection-id}/schema',
    tags: ['external.externalConnection'],
    summary: 'Update the navigation property schema in external',
  })
  .input(type({ 'externalConnection-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

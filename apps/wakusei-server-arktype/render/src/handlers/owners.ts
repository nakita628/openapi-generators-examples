import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AuditLogWithCursorSchema,
  OwnerSchema,
  OwnerWithCursorSchema,
  TeamMemberRoleSchema,
  TeamMemberSchema,
  TeamMembersSchema,
} from '../components'

export const deleteOwnersOwnerIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/owners/{ownerId}/members/{userId}',
    tags: ['Workspaces'],
    summary: 'Remove workspace member',
    description: 'Remove a user from the specified workspace.\n',
    successStatus: 204,
  })
  .input(type({ ownerId: type('string'), userId: type('string').and(/^usr-[0-9a-v]{20}$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOwnersOwnerIdMembersUserId = os
  .route({
    method: 'PATCH',
    path: '/owners/{ownerId}/members/{userId}',
    tags: ['Workspaces'],
    summary: 'Update workspace member role',
    description: 'Update the role of an existing workspace member.\n',
  })
  .input(
    type({
      ownerId: type('string'),
      userId: type('string').and(/^usr-[0-9a-v]{20}$/),
      role: TeamMemberRoleSchema,
    }),
  )
  .output(TeamMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwners = os
  .route({
    method: 'GET',
    path: '/owners',
    tags: ['Workspaces'],
    summary: 'List workspaces',
    description:
      'List the workspaces that your API key has access to, optionally filtered by name or owner email address.\n',
  })
  .input(
    type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'email?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(OwnerWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwnersOwnerId = os
  .route({
    method: 'GET',
    path: '/owners/{ownerId}',
    tags: ['Workspaces'],
    summary: 'Retrieve workspace',
    description:
      "Retrieve the workspace with the provided ID.\n\nWorkspace IDs start with `tea-`. If you provide a user ID (starts with `own-`), this endpoint returns the user's default workspace.\n",
  })
  .input(type({ ownerId: type('string') }))
  .output(OwnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwnersOwnerIdMembers = os
  .route({
    method: 'GET',
    path: '/owners/{ownerId}/members',
    tags: ['Workspaces'],
    summary: 'List workspace members',
    description: 'Retrieves the list of users belonging to the workspace with the provided ID.\n',
  })
  .input(type({ ownerId: type('string') }))
  .output(TeamMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwnersOwnerIdAuditLogs = os
  .route({
    method: 'GET',
    path: '/owners/{ownerId}/audit-logs',
    tags: ['Audit Logs'],
    summary: 'List workspace audit logs',
    description:
      'Retrieve audit logs for a specific workspace with optional filtering and pagination.\n',
  })
  .input(
    type({
      ownerId: type('string'),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(AuditLogWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

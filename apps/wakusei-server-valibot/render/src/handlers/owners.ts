import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      ownerId: v.string(),
      userId: v.pipe(
        v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
        v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
      ),
    }),
  )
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
    v.object({
      ownerId: v.string(),
      userId: v.pipe(
        v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
        v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
      ),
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
    v.object({
      name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(OwnerWithCursorSchema))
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
  .input(v.object({ ownerId: v.string() }))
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
  .input(v.object({ ownerId: v.string() }))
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
    v.object({
      ownerId: v.string(),
      startTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2023-01-01T00:00:00Z'] }),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2023-12-31T23:59:59Z'] }),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(AuditLogWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

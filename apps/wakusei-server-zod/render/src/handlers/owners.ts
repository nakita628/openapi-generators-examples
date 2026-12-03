import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ownerId: z.string(),
      userId: z
        .string()
        .regex(/^usr-[0-9a-v]{20}$/)
        .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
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
    z.object({
      ownerId: z.string(),
      userId: z
        .string()
        .regex(/^usr-[0-9a-v]{20}$/)
        .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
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
    z.object({
      name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      email: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(OwnerWithCursorSchema))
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
  .input(z.object({ ownerId: z.string() }))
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
  .input(z.object({ ownerId: z.string() }))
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
    z.object({
      ownerId: z.string(),
      startTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-01-01T00:00:00Z'] })
        .exactOptional(),
      endTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-12-31T23:59:59Z'] })
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(AuditLogWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

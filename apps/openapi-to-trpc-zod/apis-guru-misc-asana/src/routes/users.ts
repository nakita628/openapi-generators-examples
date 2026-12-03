import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AsanaNamedResourceSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  WorkspaceMembershipCompactSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(UserCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGid: t.procedure
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: UserResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidFavorites: t.procedure
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        resource_type: z
          .enum(['portfolio', 'project', 'tag', 'task', 'user', 'project_template'])
          .default('project'),
        workspace: z.string(),
      }),
    )
    .output(z.object({ data: z.array(AsanaNamedResourceSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidTeamMemberships: t.procedure
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
      }),
    )
    .output(z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidTeams: t.procedure
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
        organization: z.string(),
      }),
    )
    .output(z.object({ data: z.array(TeamCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidUserTaskList: t.procedure
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        workspace: z.string(),
      }),
    )
    .output(z.object({ data: UserTaskListCompactSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidWorkspaceMemberships: t.procedure
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(WorkspaceMembershipCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

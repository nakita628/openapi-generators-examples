import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectTemplateCompactSchema,
  TeamAddUserRequestSchema,
  TeamMembershipCompactSchema,
  TeamRemoveUserRequestSchema,
  TeamRequestSchema,
  TeamResponseSchema,
  UserCompactSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  putTeams: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.string(),
          data: TeamRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: TeamResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.string(),
          data: TeamRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: TeamResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamGid: t.procedure
    .input(
      v.object({
        team_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: TeamResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamGidAddUser: t.procedure
    .input(
      v.object({
        team_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TeamAddUserRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: TeamMembershipCompactSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamGidProjectTemplates: t.procedure
    .input(
      v.object({
        team_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ProjectTemplateCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamGidProjects: t.procedure
    .input(
      v.object({
        team_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
        archived: v.optional(v.boolean()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ProjectCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamGidProjects: t.procedure
    .input(
      v.object({
        team_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(ProjectRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: ProjectResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamGidRemoveUser: t.procedure
    .input(
      v.object({
        team_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TeamRemoveUserRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamGidTeamMemberships: t.procedure
    .input(
      v.object({
        team_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TeamMembershipCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamGidUsers: t.procedure
    .input(
      v.object({
        team_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(UserCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

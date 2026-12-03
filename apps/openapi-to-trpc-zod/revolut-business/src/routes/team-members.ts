import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TeamMemberSchema } from '../components'

const t = initTRPC.create()

export const teamMembersRouter = t.router({
  getTeamMembers: t.procedure
    .input(
      z.object({
        created_before: z.iso
          .datetime({ offset: true })
          .default('the date-time at which the request is made')
          .exactOptional(),
        limit: z.number().min(1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(z.array(TeamMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamMembers: t.procedure
    .input(
      z.object({
        email: z.email().meta({ description: 'The email address of the invited member.' }),
        role_id: z
          .string()
          .meta({
            description:
              'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
          }),
      }),
    )
    .output(
      z.object({
        email: z.email().meta({ description: 'The email address of the invited member.' }),
        id: z.string().meta({ description: 'The ID of the invited member.' }),
        role_id: z
          .string()
          .meta({
            description:
              'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
          }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date and time when the member was created.' }),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date and time when the member was last updated.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMembersTeamMemberId: t.procedure
    .input(
      z.object({
        team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
      }),
    )
    .output(TeamMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembersTeamMemberId: t.procedure
    .input(
      z.object({
        team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembersTeamMemberIdDepartment: t.procedure
    .input(
      z.object({
        team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        department_id: z
          .uuid()
          .meta({ description: 'The ID of the department to assign to the team member.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembersTeamMemberIdDepartment: t.procedure
    .input(
      z.object({
        team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembersTeamMemberIdManager: t.procedure
    .input(
      z.object({
        team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        manager_id: z
          .uuid()
          .meta({ description: 'The ID of the manager to assign to the team member.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembersTeamMemberIdManager: t.procedure
    .input(
      z.object({
        team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembersTeamMemberIdRole: t.procedure
    .input(
      z.object({
        team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        role_id: z
          .string()
          .max(40)
          .meta({
            description:
              'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamMembersTeamMemberIdSuspend: t.procedure
    .input(
      z.object({
        team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamMembersTeamMemberIdUnsuspend: t.procedure
    .input(
      z.object({
        team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

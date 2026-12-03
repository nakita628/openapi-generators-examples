import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchResponseTeamMemberResponseSchema,
  CollectionResponseTeamMemberResponseForwardPagingSchema,
  CollectionResponseTeamResponseForwardPagingSchema,
  TeamCreateRequestSchema,
  TeamMemberAssignmentSchema,
  TeamMemberResponseSchema,
  TeamResponseSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsTeams202609: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseTeamResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609: t.procedure
    .input(TeamCreateRequestSchema)
    .output(TeamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTeams202609TeamId: t.procedure
    .input(z.object({ teamId: z.string().meta({ examples: [null] }) }))
    .output(TeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsTeams202609TeamId: t.procedure
    .input(z.object({ teamId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsTeams202609TeamId: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ examples: [null] }),
        name: z
          .object({})
          .meta({
            description: 'An object representing the new name for the team.',
            examples: [null],
          }),
        parentTeamId: z
          .object({})
          .meta({
            description:
              'An object representing the ID of the parent team to which this team will be associated.',
            examples: [null],
          }),
      }),
    )
    .output(TeamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTeams202609TeamIdMembers: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseTeamMemberResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609TeamIdMembers: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ examples: [null] }),
        type: z
          .enum(['DEFAULT', 'EXTRA'])
          .meta({
            description:
              "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
            examples: [null],
          }),
        userId: z
          .string()
          .meta({
            description:
              'The unique identifier for the user being assigned to the team. It is a string.',
            examples: [null],
          }),
      }),
    )
    .output(TeamMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609TeamIdMembersBatch: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ examples: [null] }),
        inputs: z
          .array(TeamMemberAssignmentSchema)
          .meta({
            description:
              "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseTeamMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsTeams202609TeamIdMembersUserId: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ examples: [null] }),
        userId: z.string().meta({ examples: [null] }),
        type: z
          .enum(['DEFAULT', 'EXTRA'])
          .default('DEFAULT')
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

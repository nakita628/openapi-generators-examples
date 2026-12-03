import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MembershipListSchema,
  MembershipSchema,
  PreferencesSchema,
  TeamListSchema,
  TeamSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(
      z.object({
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(TeamListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Team name. Max length: 128 chars.' }),
        roles: z
          .array(z.string())
          .meta({
            description:
              'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
          })
          .exactOptional(),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamId: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamId: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        name: z.string().meta({ description: 'New team name. Max length: 128 chars.' }),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamId: t.procedure.input(z.object({ teamId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamIdMemberships: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(MembershipListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMemberships: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        email: z.string().meta({ description: 'Email of the new team member.' }).exactOptional(),
        userId: z
          .string()
          .meta({ description: 'ID of the user to be added to a team.' })
          .exactOptional(),
        phone: z
          .string()
          .meta({
            description:
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
          }),
        url: z
          .string()
          .meta({
            description:
              'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the new team member. Max length: 128 chars.' })
          .exactOptional(),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembershipsMembershipId: t.procedure
    .input(z.object({ teamId: z.string(), membershipId: z.string() }))
    .output(MembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdMembershipsMembershipId: t.procedure
    .input(z.object({ teamId: z.string(), membershipId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdMembershipsMembershipId: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        membershipId: z.string(),
        roles: z
          .array(z.string())
          .meta({
            description:
              "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
          }),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdMembershipsMembershipIdStatus: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        membershipId: z.string(),
        userId: z.string().meta({ description: 'User ID.' }),
        secret: z.string().meta({ description: 'Secret key.' }),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrefs: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(PreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdPrefs: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        prefs: z.object({}).meta({ description: 'Prefs key-value JSON object.' }),
      }),
    )
    .output(PreferencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

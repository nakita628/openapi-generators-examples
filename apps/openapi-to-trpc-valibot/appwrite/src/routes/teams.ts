import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        queries: v.optional(v.array(v.string()), []),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(TeamListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Team name. Max length: 128 chars.')),
        roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
            ),
          ),
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamId: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamId: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        name: v.pipe(v.string(), v.description('New team name. Max length: 128 chars.')),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamId: t.procedure.input(v.object({ teamId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamIdMemberships: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        queries: v.optional(v.array(v.string()), []),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(MembershipListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMemberships: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        email: v.optional(v.pipe(v.string(), v.description('Email of the new team member.'))),
        userId: v.optional(
          v.pipe(v.string(), v.description('ID of the user to be added to a team.')),
        ),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        roles: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Name of the new team member. Max length: 128 chars.')),
        ),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembershipsMembershipId: t.procedure
    .input(v.object({ teamId: v.string(), membershipId: v.string() }))
    .output(MembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdMembershipsMembershipId: t.procedure
    .input(v.object({ teamId: v.string(), membershipId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdMembershipsMembershipId: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        membershipId: v.string(),
        roles: v.pipe(
          v.array(v.string()),
          v.description(
            "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
          ),
        ),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdMembershipsMembershipIdStatus: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        membershipId: v.string(),
        userId: v.pipe(v.string(), v.description('User ID.')),
        secret: v.pipe(v.string(), v.description('Secret key.')),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrefs: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(PreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdPrefs: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')),
      }),
    )
    .output(PreferencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const teamRouter = t.router({
  getTeamTeamname: t.procedure
    .input(v.object({ teamname: v.string() }))
    .output(
      v.object({
        '@id': v.optional(
          v.pipe(v.string(), v.description("URL of the Teams's JSON representation.")),
        ),
        logo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
            ),
          ),
        ),
        logo_email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
            ),
          ),
        ),
        members: v.optional(
          v.pipe(v.array(v.any()), v.description('The user objects that generate a team member.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The displayed team name.'))),
        profile: v.optional(v.pipe(v.string(), v.description('The URL of the Team profile.'))),
        sub: v.pipe(
          v.string(),
          v.description(
            'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

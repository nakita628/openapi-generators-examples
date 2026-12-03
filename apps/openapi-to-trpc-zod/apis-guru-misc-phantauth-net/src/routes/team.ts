import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const teamRouter = t.router({
  getTeamTeamname: t.procedure
    .input(z.object({ teamname: z.string() }))
    .output(
      z.object({
        '@id': z
          .string()
          .meta({ description: "URL of the Teams's JSON representation." })
          .exactOptional(),
        logo: z
          .string()
          .meta({
            description:
              'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
          })
          .exactOptional(),
        logo_email: z
          .string()
          .meta({
            description:
              'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
          })
          .exactOptional(),
        members: z
          .array(z.any())
          .meta({ description: 'The user objects that generate a team member.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The displayed team name.' }).exactOptional(),
        profile: z.string().meta({ description: 'The URL of the Team profile.' }).exactOptional(),
        sub: z
          .string()
          .meta({
            description:
              'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

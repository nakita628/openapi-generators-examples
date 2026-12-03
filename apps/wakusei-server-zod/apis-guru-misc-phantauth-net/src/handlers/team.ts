import { os } from '@orpc/server'
import * as z from 'zod'

export const getTeamTeamname = os
  .route({
    method: 'GET',
    path: '/team/{teamname}',
    tags: ['Team'],
    summary: 'Get a Team',
    description:
      'Use this endpoint to generate a random group of users. The team is generated in a deterministic way, on the basis of the team name given as the path parameter.\nIn the case of identical team names, the endpoint will generate the same team object. The properties of the generated team object are randomly generated on the basis of the team name.\nIn lack of a team name, all calls generate a different team object to the randomly generated team name.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

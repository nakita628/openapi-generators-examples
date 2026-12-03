import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTeamTeamname = os
  .route({
    method: 'GET',
    path: '/team/{teamname}',
    tags: ['Team'],
    summary: 'Get a Team',
    description:
      'Use this endpoint to generate a random group of users. The team is generated in a deterministic way, on the basis of the team name given as the path parameter.\nIn the case of identical team names, the endpoint will generate the same team object. The properties of the generated team object are randomly generated on the basis of the team name.\nIn lack of a team name, all calls generate a different team object to the randomly generated team name.',
  })
  .input(type({ teamname: type('string') }))
  .output(
    type({
      '@id?': type('string').describe("URL of the Teams's JSON representation."),
      'logo?': type('string').describe(
        'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
      ),
      'logo_email?': type('string').describe(
        'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
      ),
      'members?': type('unknown[]').describe('The user objects that generate a team member.'),
      'name?': type('string').describe('The displayed team name.'),
      'profile?': type('string').describe('The URL of the Team profile.'),
      sub: type('string').describe(
        'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

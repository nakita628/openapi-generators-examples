import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFleetFleetname = os
  .route({
    method: 'GET',
    path: '/fleet/{fleetname}',
    tags: ['Fleet'],
    summary: 'Get a Fleet',
    description:
      'Use this endpoint to generate a random group of clients. The feleet is generated in a deterministic way, on the basis of a fleet name given as a path parameter.\nIn the case of identical fleet names, the endpoint will generate the same fleet object. The properties of the generated fleet object are randomly generated on the basis of the fleet name.\nIn lack of a fleet name, all calls generate a different fleet object to the randomly generated fleet name.',
  })
  .input(type({ fleetname: type('string') }))
  .output(
    type({
      '@id?': type('string').describe("URL of the Fleet's JSON representation."),
      'logo?': type('string').describe(
        'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
      ),
      'logo_email?': type('string').describe(
        'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
      ),
      'members?': type('unknown[]').describe('The client objects included in a fleet.'),
      'name?': type('string').describe('The displayed fleet name.'),
      'profile?': type('string').describe('The URL of the Fleet profile.'),
      sub: type('string').describe(
        'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

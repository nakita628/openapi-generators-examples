import { os } from '@orpc/server'
import * as z from 'zod'

export const getFleetFleetname = os
  .route({
    method: 'GET',
    path: '/fleet/{fleetname}',
    tags: ['Fleet'],
    summary: 'Get a Fleet',
    description:
      'Use this endpoint to generate a random group of clients. The feleet is generated in a deterministic way, on the basis of a fleet name given as a path parameter.\nIn the case of identical fleet names, the endpoint will generate the same fleet object. The properties of the generated fleet object are randomly generated on the basis of the fleet name.\nIn lack of a fleet name, all calls generate a different fleet object to the randomly generated fleet name.',
  })
  .input(z.object({ fleetname: z.string() }))
  .output(
    z.object({
      '@id': z
        .string()
        .meta({ description: "URL of the Fleet's JSON representation." })
        .exactOptional(),
      logo: z
        .string()
        .meta({
          description:
            'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
        })
        .exactOptional(),
      logo_email: z
        .string()
        .meta({
          description:
            'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
        })
        .exactOptional(),
      members: z
        .array(z.any())
        .meta({ description: 'The client objects included in a fleet.' })
        .exactOptional(),
      name: z.string().meta({ description: 'The displayed fleet name.' }).exactOptional(),
      profile: z.string().meta({ description: 'The URL of the Fleet profile.' }).exactOptional(),
      sub: z
        .string()
        .meta({
          description:
            'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

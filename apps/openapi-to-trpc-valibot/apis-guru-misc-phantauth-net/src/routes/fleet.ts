import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const fleetRouter = t.router({
  getFleetFleetname: t.procedure
    .input(v.object({ fleetname: v.string() }))
    .output(
      v.object({
        '@id': v.optional(
          v.pipe(v.string(), v.description("URL of the Fleet's JSON representation.")),
        ),
        logo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
            ),
          ),
        ),
        logo_email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
            ),
          ),
        ),
        members: v.optional(
          v.pipe(v.array(v.any()), v.description('The client objects included in a fleet.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The displayed fleet name.'))),
        profile: v.optional(v.pipe(v.string(), v.description('The URL of the Fleet profile.'))),
        sub: v.pipe(
          v.string(),
          v.description(
            'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

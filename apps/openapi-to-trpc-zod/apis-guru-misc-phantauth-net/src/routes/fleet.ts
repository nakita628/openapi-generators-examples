import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const fleetRouter = t.router({
  getFleetFleetname: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

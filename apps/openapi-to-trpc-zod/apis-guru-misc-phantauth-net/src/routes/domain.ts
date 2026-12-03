import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const domainRouter = t.router({
  getDomainDomainname: t.procedure
    .input(z.object({ domainname: z.string() }))
    .output(
      z.object({
        '@id': z
          .string()
          .meta({ description: "The URL of the domain's JSON representation." })
          .exactOptional(),
        logo: z
          .string()
          .meta({
            description:
              'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
          })
          .exactOptional(),
        members: z
          .array(z.any())
          .meta({ description: 'The tenants included in a domain.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The displayed domain name.' }).exactOptional(),
        profile: z
          .string()
          .meta({ description: "The URL of the domain's webpage." })
          .exactOptional(),
        sub: z
          .string()
          .meta({ description: 'The fully qualified DNS name of the domain (e.g. phantauth.net).' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
